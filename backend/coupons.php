<?php
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));
    $code = strtoupper($data->code);

    $stmt = $conn->prepare("SELECT * FROM coupons WHERE code = :code AND is_active = 1");
    $stmt->execute(['code' => $code]);
    $coupon = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($coupon) {
        echo json_encode(["status" => "success", "discount" => $coupon['discount_percent'], "description" => $coupon['description']]);
    } else {
        http_response_code(404);
        echo json_encode(["status" => "error", "message" => "Invalid or expired coupon"]);
    }
}
?>
