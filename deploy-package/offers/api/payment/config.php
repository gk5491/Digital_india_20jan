<?php
require_once __DIR__ . '/../../php/config/cors.php';
require_once __DIR__ . '/../../php/config/env.php';

/**
 * Payment Configuration API
 * GET /api/payment/config
 */

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

try {
    // Load environment variables
    $env = loadEnv(__DIR__ . '/../../.env');
    
    // Get Razorpay configuration from environment
    $keyId = $env['RAZORPAY_KEY_ID'] ?? null;
    $testKeyId = $env['RAZORPAY_TEST_KEY_ID'] ?? null;

    // Prefer test credentials in development
    $configKeyId = $testKeyId ?: $keyId;

    if (!$configKeyId) {
        echo json_encode([
            'key' => null,
            'enabled' => false,
            'message' => 'Razorpay not configured'
        ]);
        exit;
    }

    echo json_encode([
        'key' => $configKeyId,
        'enabled' => true
    ]);
} catch (Exception $e) {
    error_log('Payment config error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['message' => 'Failed to fetch payment configuration']);
}