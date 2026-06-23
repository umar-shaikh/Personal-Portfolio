<?php
/**
 * Resume API Endpoint
 * GET    /api/resume.php            - Get active resume info
 * GET    /api/resume.php?download=1 - Download resume file
 * POST   /api/resume.php            - Upload new resume (admin)
 * DELETE /api/resume.php?id={id}    - Delete resume (admin)
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = new Database();
$conn = $db->connect();

// Upload directory - relative to backend folder
$uploadDir = realpath(__DIR__ . '/../uploads/') ?: __DIR__ . '/../uploads/';

// Ensure upload directory exists
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

switch ($method) {
    case 'GET':
        if (isset($_GET['download']) && $_GET['download'] == '1') {
            // Download resume file
            $stmt = $conn->prepare("SELECT * FROM resume WHERE is_active = 1 ORDER BY uploaded_at DESC LIMIT 1");
            $stmt->execute();
            $result = $stmt->get_result();
            $resume = $result->fetch_assoc();
            
            if (!$resume) {
                sendResponse(['success' => false, 'message' => 'No resume found'], 404);
            }
            
            $filePath = $uploadDir . basename($resume['file_name']);
            
            if (!file_exists($filePath)) {
                sendResponse(['success' => false, 'message' => 'File not found on server'], 404);
            }
            
            // Clear any previous output
            ob_clean();
            
            header('Content-Type: ' . $resume['mime_type']);
            header('Content-Disposition: attachment; filename="' . $resume['file_name'] . '"');
            header('Content-Length: ' . filesize($filePath));
            header('Cache-Control: no-cache');
            
            readfile($filePath);
            exit();
        } else {
            // Get active resume info
            $stmt = $conn->prepare("SELECT id, file_name, file_size, mime_type, uploaded_at FROM resume WHERE is_active = 1 ORDER BY uploaded_at DESC LIMIT 1");
            $stmt->execute();
            $result = $stmt->get_result();
            
            if ($resume = $result->fetch_assoc()) {
                $resume['file_size_formatted'] = formatFileSize($resume['file_size']);
                sendResponse(['success' => true, 'data' => $resume]);
            } else {
                sendResponse(['success' => false, 'message' => 'No resume uploaded yet']);
            }
        }
        break;

    case 'POST':
        // Upload new resume
        if (!isset($_FILES['resume'])) {
            sendResponse(['success' => false, 'message' => 'No file uploaded'], 400);
        }

        $file = $_FILES['resume'];
        
        // Check for upload errors
        if ($file['error'] !== UPLOAD_ERR_OK) {
            sendResponse(['success' => false, 'message' => 'Upload error: ' . uploadErrorMessage($file['error'])], 400);
        }
        
        // Validate file type
        $allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-word.document.macroEnabled.12'
        ];
        
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);
        
        if (!in_array($mimeType, $allowedTypes)) {
            sendResponse(['success' => false, 'message' => 'Invalid file type. Only PDF and DOC/DOCX files are allowed.'], 400);
        }
        
        // Validate file size (max 10MB)
        $maxSize = 10 * 1024 * 1024; // 10MB
        if ($file['size'] > $maxSize) {
            sendResponse(['success' => false, 'message' => 'File too large. Maximum size is 10MB.'], 400);
        }
        
        // Generate unique filename
        $originalName = $file['name'];
        $extension = pathinfo($originalName, PATHINFO_EXTENSION);
        $newFileName = 'resume_' . time() . '_' . uniqid() . '.' . $extension;
        $destination = $uploadDir . $newFileName;
        
        // Move uploaded file
        if (!move_uploaded_file($file['tmp_name'], $destination)) {
            sendResponse(['success' => false, 'message' => 'Failed to save file'], 500);
        }
        
        // Deactivate previous resumes
        $conn->query("UPDATE resume SET is_active = 0");
        
        // Insert new resume record
        $stmt = $conn->prepare("INSERT INTO resume (file_name, file_path, file_size, mime_type, is_active) VALUES (?, ?, ?, ?, 1)");
        $stmt->bind_param("ssis", $originalName, $newFileName, $file['size'], $mimeType);
        
        if ($stmt->execute()) {
            sendResponse([
                'success' => true, 
                'message' => 'Resume uploaded successfully',
                'data' => [
                    'id' => $conn->insert_id,
                    'file_name' => $originalName,
                    'file_size' => formatFileSize($file['size']),
                    'mime_type' => $mimeType
                ]
            ]);
        } else {
            // Clean up file if DB insert failed
            unlink($destination);
            sendResponse(['success' => false, 'message' => 'Failed to save resume record'], 500);
        }
        break;

    case 'DELETE':
        if (!isset($_GET['id'])) {
            sendResponse(['success' => false, 'message' => 'Resume ID is required'], 400);
        }
        
        $id = intval($_GET['id']);
        
        // Get file path first
        $stmt = $conn->prepare("SELECT file_path FROM resume WHERE id = ?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        $resume = $result->fetch_assoc();
        
        if ($resume) {
            // Delete file
            $filePath = $uploadDir . $resume['file_path'];
            if (file_exists($filePath)) {
                unlink($filePath);
            }
            
            // Delete record
            $stmt = $conn->prepare("DELETE FROM resume WHERE id = ?");
            $stmt->bind_param("i", $id);
            
            if ($stmt->execute()) {
                sendResponse(['success' => true, 'message' => 'Resume deleted successfully']);
            } else {
                sendResponse(['success' => false, 'message' => 'Failed to delete resume'], 500);
            }
        } else {
            sendResponse(['success' => false, 'message' => 'Resume not found'], 404);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$db->close();

// Helper functions
function formatFileSize($bytes) {
    if ($bytes >= 1073741824) {
        return number_format($bytes / 1073741824, 2) . ' GB';
    } elseif ($bytes >= 1048576) {
        return number_format($bytes / 1048576, 2) . ' MB';
    } elseif ($bytes >= 1024) {
        return number_format($bytes / 1024, 2) . ' KB';
    } else {
        return $bytes . ' bytes';
    }
}

function uploadErrorMessage($errorCode) {
    switch ($errorCode) {
        case UPLOAD_ERR_INI_SIZE:
            return 'File exceeds server upload limit';
        case UPLOAD_ERR_FORM_SIZE:
            return 'File exceeds form upload limit';
        case UPLOAD_ERR_PARTIAL:
            return 'File was only partially uploaded';
        case UPLOAD_ERR_NO_FILE:
            return 'No file was uploaded';
        case UPLOAD_ERR_NO_TMP_DIR:
            return 'Missing temporary folder';
        case UPLOAD_ERR_CANT_WRITE:
            return 'Failed to write file to disk';
        case UPLOAD_ERR_EXTENSION:
            return 'Upload stopped by extension';
        default:
            return 'Unknown upload error';
    }
}
