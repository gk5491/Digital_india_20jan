<?php
/**
 * Environment Variable Loader
 * Loads variables from .env file
 */

function loadEnv($filePath) {
    if (!file_exists($filePath)) {
        return [];
    }

    $env = [];
    $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    
    foreach ($lines as $line) {
        // Skip comments
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        
        // Parse KEY=VALUE
        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);
            
            // Remove quotes if present
            if (preg_match('/^(["\'])(.*)\\1$/', $value, $matches)) {
                $value = $matches[2];
            }
            
            $env[$key] = $value;
            
            // Also set as environment variable
            putenv("$key=$value");
            $_ENV[$key] = $value;
        }
    }
    
    return $env;
}
