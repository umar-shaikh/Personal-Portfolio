<?php
/**
 * Contact API Endpoint
 * GET    /api/contact.php           - List all messages (admin)
 * POST   /api/contact.php           - Send contact message
 * PUT    /api/contact.php           - Mark message as read (admin)
 * DELETE /api/contact.php?id={id}   - Delete message (admin)
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = new Database();
$conn = $db->connect();

switch ($method) {
    case 'GET':
        // List all contact messages (for admin panel)
        $sql = "SELECT * FROM contact_messages ORDER BY created_at DESC";
        $result = $conn->query($sql);
        
        $messages = [];
        while ($row = $result->fetch_assoc()) {
            $messages[] = $row;
        }
        
        // Get unread count
        $unreadResult = $conn->query("SELECT COUNT(*) as count FROM contact_messages WHERE is_read = 0");
        $unreadCount = $unreadResult->fetch_assoc()['count'];
        
        sendResponse([
            'success' => true, 
            'data' => $messages,
            'unread_count' => intval($unreadCount)
        ]);
        break;

    case 'POST':
        // Send contact message
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$data) {
            sendResponse(['success' => false, 'message' => 'Invalid JSON data'], 400);
        }
        
        $missing = validateRequired(['name', 'email', 'subject', 'message'], $data);
        
        if (!empty($missing)) {
            sendResponse(['success' => false, 'message' => 'Missing required fields: ' . implode(', ', $missing)], 400);
        }
        
        $name = sanitize($data['name']);
        $email = sanitize($data['email']);
        $subject = sanitize($data['subject']);
        $message = $data['message'];
        
        // Validate email
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            sendResponse(['success' => false, 'message' => 'Invalid email address'], 400);
        }
        
        $stmt = $conn->prepare("INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $name, $email, $subject, $message);
        
        if ($stmt->execute()) {
            sendResponse([
                'success' => true, 
                'message' => 'Message sent successfully! I will get back to you soon.'
            ]);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to send message: ' . $conn->error], 500);
        }
        break;

    case 'PUT':
        // Mark message as read
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['id'])) {
            sendResponse(['success' => false, 'message' => 'Message ID is required'], 400);
        }
        
        $id = intval($data['id']);
        $isRead = isset($data['is_read']) ? intval($data['is_read']) : 1;
        
        $stmt = $conn->prepare("UPDATE contact_messages SET is_read = ? WHERE id = ?");
        $stmt->bind_param("ii", $isRead, $id);
        
        if ($stmt->execute()) {
            sendResponse(['success' => true, 'message' => 'Message updated successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to update message'], 500);
        }
        break;

    case 'DELETE':
        if (!isset($_GET['id'])) {
            sendResponse(['success' => false, 'message' => 'Message ID is required'], 400);
        }
        
        $id = intval($_GET['id']);
        $stmt = $conn->prepare("DELETE FROM contact_messages WHERE id = ?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            sendResponse(['success' => true, 'message' => 'Message deleted successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to delete message'], 500);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$db->close();
