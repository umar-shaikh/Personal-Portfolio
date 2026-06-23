<?php
/**
 * Projects API Endpoint
 * GET    /api/projects.php           - List all projects
 * GET    /api/projects.php?id={id}   - Get single project
 * POST   /api/projects.php           - Create project (admin)
 * PUT    /api/projects.php           - Update project (admin)
 * DELETE /api/projects.php?id={id}   - Delete project (admin)
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = new Database();
$conn = $db->connect();

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            // Get single project
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("SELECT * FROM projects WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            
            if ($project = $result->fetch_assoc()) {
                sendResponse(['success' => true, 'data' => $project]);
            } else {
                sendResponse(['success' => false, 'message' => 'Project not found'], 404);
            }
        } else {
            // List all projects with optional filter
            $category = isset($_GET['category']) ? sanitize($_GET['category']) : null;
            $status = isset($_GET['status']) ? sanitize($_GET['status']) : 'active';
            
            $sql = "SELECT * FROM projects WHERE 1=1";
            $params = [];
            $types = "";
            
            if ($category) {
                $sql .= " AND category = ?";
                $params[] = $category;
                $types .= "s";
            }
            
            if ($status) {
                $sql .= " AND status = ?";
                $params[] = $status;
                $types .= "s";
            }
            
            $sql .= " ORDER BY created_at DESC";
            
            $stmt = $conn->prepare($sql);
            
            if (!empty($params)) {
                $stmt->bind_param($types, ...$params);
            }
            
            $stmt->execute();
            $result = $stmt->get_result();
            
            $projects = [];
            while ($row = $result->fetch_assoc()) {
                $projects[] = $row;
            }
            
            sendResponse(['success' => true, 'data' => $projects]);
        }
        break;

    case 'POST':
        // Create new project
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$data) {
            sendResponse(['success' => false, 'message' => 'Invalid JSON data'], 400);
        }
        
        $missing = validateRequired(['title', 'description', 'tech_stack', 'category'], $data);
        
        if (!empty($missing)) {
            sendResponse(['success' => false, 'message' => 'Missing required fields: ' . implode(', ', $missing)], 400);
        }
        
        $title = sanitize($data['title']);
        $description = $data['description'];
        $tech_stack = sanitize($data['tech_stack']);
        $github_url = isset($data['github_url']) ? sanitize($data['github_url']) : null;
        $live_url = isset($data['live_url']) ? sanitize($data['live_url']) : null;
        $image_path = isset($data['image_path']) ? sanitize($data['image_path']) : null;
        $category = sanitize($data['category']);
        $status = isset($data['status']) ? sanitize($data['status']) : 'active';
        
        $stmt = $conn->prepare("INSERT INTO projects (title, description, tech_stack, github_url, live_url, image_path, category, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssssss", $title, $description, $tech_stack, $github_url, $live_url, $image_path, $category, $status);
        
        if ($stmt->execute()) {
            sendResponse(['success' => true, 'message' => 'Project created successfully', 'id' => $conn->insert_id]);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to create project: ' . $conn->error], 500);
        }
        break;

    case 'PUT':
        // Update project
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$data || !isset($data['id'])) {
            sendResponse(['success' => false, 'message' => 'Project ID is required'], 400);
        }
        
        $id = intval($data['id']);
        $updates = [];
        $params = [];
        $types = "";
        
        if (isset($data['title'])) {
            $updates[] = "title = ?";
            $params[] = sanitize($data['title']);
            $types .= "s";
        }
        if (isset($data['description'])) {
            $updates[] = "description = ?";
            $params[] = $data['description'];
            $types .= "s";
        }
        if (isset($data['tech_stack'])) {
            $updates[] = "tech_stack = ?";
            $params[] = sanitize($data['tech_stack']);
            $types .= "s";
        }
        if (isset($data['github_url'])) {
            $updates[] = "github_url = ?";
            $params[] = sanitize($data['github_url']);
            $types .= "s";
        }
        if (isset($data['live_url'])) {
            $updates[] = "live_url = ?";
            $params[] = sanitize($data['live_url']);
            $types .= "s";
        }
        if (isset($data['image_path'])) {
            $updates[] = "image_path = ?";
            $params[] = sanitize($data['image_path']);
            $types .= "s";
        }
        if (isset($data['category'])) {
            $updates[] = "category = ?";
            $params[] = sanitize($data['category']);
            $types .= "s";
        }
        if (isset($data['status'])) {
            $updates[] = "status = ?";
            $params[] = sanitize($data['status']);
            $types .= "s";
        }
        
        if (empty($updates)) {
            sendResponse(['success' => false, 'message' => 'No fields to update'], 400);
        }
        
        $sql = "UPDATE projects SET " . implode(", ", $updates) . " WHERE id = ?";
        $params[] = $id;
        $types .= "i";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param($types, ...$params);
        
        if ($stmt->execute()) {
            sendResponse(['success' => true, 'message' => 'Project updated successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to update project: ' . $conn->error], 500);
        }
        break;

    case 'DELETE':
        // Delete project
        if (!isset($_GET['id'])) {
            sendResponse(['success' => false, 'message' => 'Project ID is required'], 400);
        }
        
        $id = intval($_GET['id']);
        $stmt = $conn->prepare("DELETE FROM projects WHERE id = ?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            sendResponse(['success' => true, 'message' => 'Project deleted successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Failed to delete project: ' . $conn->error], 500);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$db->close();
