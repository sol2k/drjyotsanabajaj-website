<?php
/**
 * Live Google rating feed for the homepage.
 *
 * Best-effort: fetches the public Google knowledge panel for the clinic
 * and extracts the current rating + review count. Result is cached for
 * 6 hours in rating-cache.json. If Google blocks the fetch (common from
 * datacenter IPs), the last cached value is served; if there is no cache,
 * the clinic-verified fallback (5.0 / 69) is served so the page never
 * shows a blank.
 *
 * Output: JSON { rating, count, live: bool, updated }
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
header('X-Robots-Tag: noindex, nofollow');

$CACHE_FILE = __DIR__ . '/rating-cache.json';
$CACHE_TTL  = 6 * 60 * 60; // 6 hours
$FALLBACK   = ['rating' => '5.0', 'count' => 69];

function serve(array $data, bool $live): void {
    echo json_encode([
        'rating'  => $data['rating'],
        'count'   => $data['count'],
        'live'    => $live,
        'updated' => date('c'),
    ]);
    exit;
}

// 1. Serve fresh cache if still valid.
if (is_file($CACHE_FILE) && (time() - filemtime($CACHE_FILE) < $CACHE_TTL)) {
    $cached = json_decode((string) file_get_contents($CACHE_FILE), true);
    if (is_array($cached) && isset($cached['rating'], $cached['count'])) {
        serve($cached, false);
    }
}

// 2. Try a live fetch of the Google knowledge panel.
$result = null;
$query = 'Dr.+Jyotsana+Bajaj+Bajaj+IVF+Fertility+and+Women%27s+Clinic+Noida';
$url = "https://www.google.com/search?q={$query}&hl=en&gl=in&num=10";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 8,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS      => 3,
    CURLOPT_USERAGENT      => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
    CURLOPT_HTTPHEADER     => ['Accept-Language: en-IN,en;q=0.9'],
    CURLOPT_SSL_VERIFYPEER => true,
]);
$html = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
curl_close($ch);

if ($html && $status === 200 && stripos($html, 'Bajaj') !== false) {
    $rating = null;
    $count  = null;

    // Patterns used by Google's knowledge panel markup.
    if (preg_match('/"ratingValue"\s*:\s*"?([0-9.]+)"?/', $html, $m)) {
        $rating = $m[1];
    }
    if (preg_match('/"reviewCount"\s*:\s*"?([0-9.,]+)"?/', $html, $m)) {
        $count = (int) str_replace(',', '', $m[1]);
    }
    // Fallback: "4.9" followed nearby by "1,234 reviews" / "(1,234)".
    if ($rating === null && preg_match('/([0-9]\.[0-9])\s*(?:★|\*)\s*\(?([0-9,]{1,6})\)?/', $html, $m)) {
        $rating = $m[1];
        $count  = (int) str_replace(',', '', $m[2]);
    }

    if ($rating !== null && $count !== null && $count > 0 && $count < 100000) {
        $result = ['rating' => $rating, 'count' => $count];
        @file_put_contents($CACHE_FILE, json_encode($result));
    }
}

// 3. Serve live result, stale cache, or fallback.
if ($result) {
    serve($result, true);
}
if (is_file($CACHE_FILE)) {
    $cached = json_decode((string) file_get_contents($CACHE_FILE), true);
    if (is_array($cached) && isset($cached['rating'], $cached['count'])) {
        @touch($CACHE_FILE); // rate-limit retries to one per CACHE_TTL
        serve($cached, false);
    }
}
// Cache the fallback so Google is only re-queried every CACHE_TTL, not per visitor.
@file_put_contents($CACHE_FILE, json_encode($FALLBACK));
serve($FALLBACK, false);
