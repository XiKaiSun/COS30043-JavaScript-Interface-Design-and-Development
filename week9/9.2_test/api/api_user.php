<?php
// Reference:
// https://www.leaseweb.com/labs/2015/10/creating-a-simple-rest-api-in-php/

// Use this API for demonstration purposes only

// get the HTTP method, path and body of the request
$method = $_SERVER['REQUEST_METHOD'];
$path_info = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '';
$request = explode('/', trim($path_info, '/'));
$input = json_decode(file_get_contents('php://input'), true);  // json string to associative array

// connect to the mysql database, provide the appropriate credentials
$conn = mysqli_connect('feenix-mariadb.swin.edu.au', 's104215442', '241000', 's104215442_db');
if (!$conn) {
    die('Could not connect: ' . mysqli_connect_error());
}

mysqli_set_charset($conn, 'utf8');

// initialise the table name accordingly
$table = "cos30043_users";

// retrieve the search key field name and value from the path
$fld = preg_replace('/[^a-z0-9_]+/i', '', array_shift($request));
$key = array_shift($request);

// retrieve the data to prepare set values
$columns = array();
$values = array();
if (isset($input) && is_array($input)) {
    $columns = preg_replace('/[^a-z0-9_]+/i', '', array_keys($input));
    foreach (array_values($input) as $v) {
        if ($v === null) {
            $values[] = null;
        } else {
            $values[] = mysqli_real_escape_string($conn, (string)$v);
        }
    }
}

// create SQL
switch ($method) {
    case 'POST':
        $sql = "SELECT * FROM `$table` WHERE username='" . $input['username'] . "' AND password='" . $input['password'] . "'";
        break;
    default:
        die('Unsupported method');
}

// execute SQL statement
$result = mysqli_query($conn, $sql);
if ($result) {
    if ($method == 'POST') {
        header('Content-Type: application/json');
        echo json_encode(mysqli_fetch_object($result));
    } else {
        echo mysqli_affected_rows($conn);
    }
} else {
    echo 'Query failed: ' . mysqli_error($conn);
}

// close mysql connection
mysqli_close($conn);
?>
