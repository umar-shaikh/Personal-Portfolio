<?php
/**
 * Umar Shaikh Portfolio - Database Configuration
 * 
 * Update these credentials to match your local MySQL setup.
 * For XAMPP/WAMP, defaults are usually:
 *   host: localhost
 *   username: root
 *   password: (empty)
 *   database: umar_portfolio
 */

// define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
// define('DB_USERNAME', getenv('DB_USERNAME') ?: 'root');
// define('DB_PASSWORD', getenv('DB_PASSWORD') ?: '');
// define('DB_NAME', getenv('DB_NAME') ?: 'umar_portfolio');

define('DB_HOST', 'sql105.infinityfree.com');
define('DB_USERNAME', 'if0_42235425');
define('DB_PASSWORD', 'Lzy9x54rue');
define('DB_NAME', 'if0_42235425_my_portfolio');

// CORS headers - allow Angular frontend to access the API
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection class
class Database {
    private $host;
    private $username;
    private $password;
    private $dbname;
    public $conn;

    public function __construct() {
        $this->host = DB_HOST;
        $this->username = DB_USERNAME;
        $this->password = DB_PASSWORD;
        $this->dbname = DB_NAME;
    }

    public function connect() {
        $this->conn = null;
        
        try {
            $this->conn = new mysqli($this->host, $this->username, $this->password, $this->dbname);
            
            if ($this->conn->connect_error) {
                throw new Exception("Connection failed: " . $this->conn->connect_error);
            }
            
            $this->conn->set_charset("utf8mb4");
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database connection failed: ' . $e->getMessage()
            ]);
            exit();
        }
        
        return $this->conn;
    }

    public function close() {
        if ($this->conn) {
            $this->conn->close();
        }
    }
}

// Helper function to send JSON response
function sendResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

// Helper function to sanitize input
function sanitize($input) {
    return htmlspecialchars(strip_tags(trim($input)));
}

// Helper function to validate required fields
function validateRequired($fields, $data) {
    $missing = [];
    foreach ($fields as $field) {
        if (!isset($data[$field]) || empty(trim($data[$field]))) {
            $missing[] = $field;
        }
    }
    return $missing;
}
