<?php
/**
 * Authentication API Endpoint
 * POST /api/auth.php?action=login  - Login
 * POST /api/auth.php?action=logout - Logout
 * GET  /api/auth.php?action=check  - Check session
 */

require_once 'config.php';

session_start();

$method = $_SERVER['REQUEST_METHOD'];
$db = new Database();
$conn = $db->connect();

if ($method !== 'POST' && $method !== 'GET') {
    sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$action = isset($_REQUEST['action']) ? sanitize($_REQUEST['action']) : '';

switch ($action) {
    case 'login':
        if ($method !== 'POST') {
            sendResponse(['success' => false, 'message' => 'POST method required'], 405);
        }
        
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$data) {
            sendResponse(['success' => false, 'message' => 'Invalid JSON data'], 400);
        }
        
        $missing = validateRequired(['username', 'password'], $data);
        
        if (!empty($missing)) {
            sendResponse(['success' => false, 'message' => 'Missing: ' . implode(', ', $missing)], 400);
        }
        
        $username = sanitize($data['username']);
        $password = $data['password'];
        
        $stmt = $conn->prepare("SELECT id, username, password_hash, email FROM admin_users WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($user = $result->fetch_assoc()) {
            if (password_verify($password, $user['password_hash'])) {
                $_SESSION['admin_id'] = $user['id'];
                $_SESSION['admin_username'] = $user['username'];
                $_SESSION['admin_email'] = $user['email'];
                
                sendResponse([
                    'success' => true,
                    'message' => 'Login successful',
                    'data' => [
                        'id' => $user['id'],
                        'username' => $user['username'],
                        'email' => $user['email']
                    ]
                ]);
            } else {
                sendResponse(['success' => false, 'message' => 'Invalid password'], 401);
            }
        } else {
            sendResponse(['success' => false, 'message' => 'User not found'], 401);
        }
        break;

    case 'logout':
        session_destroy();
        sendResponse(['success' => true, 'message' => 'Logged out successfully']);
        break;

    case 'check':
        if (isset($_SESSION['admin_id'])) {
            sendResponse([
                'success' => true,
                'authenticated' => true,
                'data' => [
                    'id' => $_SESSION['admin_id'],
                    'username' => $_SESSION['admin_username'],
                    'email' => $_SESSION['admin_email']
                ]
            ]);
        } else {
            sendResponse([
                'success' => true,
                'authenticated' => false
            ]);
        }
        break;

    case 'setup':
        // Create initial admin user (run once, then remove)
        if ($method !== 'POST') {
            sendResponse(['success' => false, 'message' => 'POST method required'], 405);
        }
        
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$data || !isset($data['username']) || !isset($data['password']) || !isset($data['email'])) {
            sendResponse(['success' => false, 'message' => 'username, password, and email required'], 400);
        }
        
        $username = sanitize($data['username']);
        $email = sanitize($data['email']);
        $passwordHash = password_hash($data['password'], PASSWORD_BCRYPT);
        
        $stmt = $conn->prepare("INSERT INTO admin_users (username, password_hash, email) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $username, $passwordHash, $email);
        
        if ($stmt->execute()) {
            sendResponse([
                'success' => true,
                'message' => 'Admin user created successfully'
            ]);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to create admin: ' . $conn->error], 500);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Invalid action'], 400);
}

$db->close();
