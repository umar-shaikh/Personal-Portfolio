<?php
/**
 * Skills API Endpoint
 * GET  /api/skills.php              - List all skills
 * GET  /api/skills.php?category={c} - List skills by category
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = new Database();
$conn = $db->connect();

switch ($method) {
    case 'GET':
        $category = isset($_GET['category']) ? sanitize($_GET['category']) : null;
        
        if ($category) {
            $stmt = $conn->prepare("SELECT * FROM skills WHERE category = ? ORDER BY display_order");
            $stmt->bind_param("s", $category);
        } else {
            $stmt = $conn->prepare("SELECT * FROM skills ORDER BY category, display_order");
        }
        
        $stmt->execute();
        $result = $stmt->get_result();
        
        $skills = [];
        while ($row = $result->fetch_assoc()) {
            $skills[] = $row;
        }
        
        // Group by category if no category filter
        if (!$category) {
            $grouped = [];
            foreach ($skills as $skill) {
                $cat = $skill['category'];
                if (!isset($grouped[$cat])) {
                    $grouped[$cat] = [];
                }
                $grouped[$cat][] = $skill;
            }
            sendResponse(['success' => true, 'data' => $grouped]);
        } else {
            sendResponse(['success' => true, 'data' => $skills]);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$db->close();
