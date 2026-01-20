<?php
require_once __DIR__ . '/../../php/config/cors.php';
require_once __DIR__ . '/../../php/config/env.php';

/**
 * Create Razorpay Order API
 * POST /api/payment/create-razorpay-order
 */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

try {
    // Load environment variables
    $env = loadEnv(__DIR__ . '/../../.env');
    
    // Get Razorpay credentials
    $keyId = $env['RAZORPAY_KEY_ID'] ?? null;
    $keySecret = $env['RAZORPAY_SECRET'] ?? null;
    
    $testKeyId = $env['RAZORPAY_TEST_KEY_ID'] ?? null;
    $testKeySecret = $env['RAZORPAY_TEST_KEY_SECRET'] ?? null;
    
    // Prefer test credentials in development
    $finalKeyId = $testKeyId ?: $keyId;
    $finalKeySecret = $testKeySecret ?: $keySecret;
    
    if (!$finalKeyId || !$finalKeySecret) {
        http_response_code(500);
        echo json_encode(['message' => 'Razorpay not configured']);
        exit;
    }
    
    // Fixed amount for Mission Digital Bharat
    $amount = 1770000; // ₹17,700 in paise
    $currency = 'INR';
    
    $options = [
        'amount' => $amount,
        'currency' => $currency,
        'receipt' => 'order_' . time(),
        'notes' => [
            'campaign' => 'Mission Digital Bharat - Republic Day 2026'
        ]
    ];
    
    // Create Razorpay order using cURL
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://api.razorpay.com/v1/orders');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($options));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Authorization: Basic ' . base64_encode($finalKeyId . ':' . $finalKeySecret)
    ]);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode === 200) {
        $order = json_decode($response, true);
        echo json_encode($order);
    } else {
        error_log('Razorpay API Error: ' . $response);
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create Razorpay order']);
    }
} catch (Exception $e) {
    error_log('Create Razorpay order error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['message' => 'Failed to create order']);
}
?>