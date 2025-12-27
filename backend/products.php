<?php
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Fetch all products
    $stmt = $conn->query("SELECT * FROM products");
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($products);
} 
elseif ($method === 'POST') {
    // Add new product (Admin only logic should be here)
    $data = json_decode(file_get_contents("php://input"));
    
    $stmt = $conn->prepare("INSERT INTO products (name, category, price, description, image, stock) VALUES (:name, :category, :price, :description, :image, :stock)");
    if ($stmt->execute([
        'name' => $data->name,
        'category' => $data->category,
        'price' => $data->price,
        'description' => $data->description ?? '',
        'image' => $data->image ?? '',
        'stock' => $data->stock ?? 0
    ])) {
        echo json_encode(["status" => "success", "id" => $conn->lastInsertId()]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to add product"]);
    }
}
?>
