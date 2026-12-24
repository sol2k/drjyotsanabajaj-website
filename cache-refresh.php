<?php
// cache-refresh.php — purges the LiteSpeed/Hostinger server cache after each deploy.
// Called automatically by the deployment workflow with the secret key. Not linked anywhere.
$key = $_GET['key'] ?? '';
if ($key !== 'bajaj-refresh-9f27c4d1') {
    http_response_code(404);
    exit('Not found');
}
header('X-LiteSpeed-Purge: *');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('X-Robots-Tag: noindex, nofollow');
http_response_code(200);
echo 'cache purged ' . date('c');
