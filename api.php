<?php
/**
 * FRITZ!Box Live Network Inspector & Hardware Probe API
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? 'probe';
$ip = trim($_GET['ip'] ?? $_POST['ip'] ?? '192.168.178.1');

// Validate IP / hostname to avoid arbitrary SSRF
$allowed = filter_var($ip, FILTER_VALIDATE_IP) || in_array(strtolower($ip), ['fritz.box', 'fritz.repeater', 'localhost']);
if (!$allowed) {
    echo json_encode(['success' => false, 'error' => 'Invalid IP or hostname provided.']);
    exit;
}

if ($action === 'probe') {
    // 1. Try to fetch /jason_boxinfo.xml (standard unauthenticated AVM endpoint)
    $boxInfoUrl = "http://{$ip}/jason_boxinfo.xml";
    $ctx = stream_context_create([
        'http' => [
            'timeout' => 3.0,
            'ignore_errors' => true,
            'user_agent' => 'FritzBox-BrandChecker/1.0'
        ]
    ]);

    $xmlContent = @file_get_contents($boxInfoUrl, false, $ctx);
    if ($xmlContent !== false && strpos($xmlContent, '<j:BoxInfo') !== false) {
        $data = parseBoxInfoXml($xmlContent);
        echo json_encode([
            'success' => true,
            'endpoint' => 'jason_boxinfo.xml',
            'data' => $data
        ]);
        exit;
    }

    // 2. Try TR-064 description endpoint
    $tr64Url = "http://{$ip}:49000/tr64desc.xml";
    $tr64Content = @file_get_contents($tr64Url, false, $ctx);
    if ($tr64Content !== false && strpos($tr64Content, 'DeviceInfo') !== false) {
        $model = extractXmlTag($tr64Content, 'friendlyName');
        $modelNumber = extractXmlTag($tr64Content, 'modelNumber');
        $serial = extractXmlTag($tr64Content, 'serialNumber');

        echo json_encode([
            'success' => true,
            'endpoint' => 'tr64desc.xml',
            'data' => [
                'name' => $model ?: 'FRITZ!Box',
                'modelNumber' => $modelNumber,
                'serial' => $serial,
                'oem' => 'unknown (TR-064 basic)',
                'isRetail' => null,
                'rawXml' => substr($tr64Content, 0, 1000)
            ]
        ]);
        exit;
    }

    echo json_encode([
        'success' => false,
        'error' => "Could not reach FRITZ!Box at {$ip}. Make sure you are connected to the FRITZ!Box Wi-Fi or LAN cable.",
        'checkedUrls' => [$boxInfoUrl, $tr64Url]
    ]);
    exit;
}

if ($action === 'check_ftp_port') {
    $fp = @fsockopen($ip, 21, $errno, $errstr, 2.0);
    if ($fp) {
        $banner = fgets($fp, 256);
        fclose($fp);
        echo json_encode([
            'success' => true,
            'open' => true,
            'banner' => trim($banner),
            'message' => 'Port 21 is reachable! The device is either in bootloader (EVA/ADAM2) or has FTP active.'
        ]);
    } else {
        echo json_encode([
            'success' => true,
            'open' => false,
            'message' => 'Port 21 is currently closed (normal during normal FRITZ!OS operation). Bootloader EVA is only active during the first ~5 seconds after plugging in power.'
        ]);
    }
    exit;
}

function parseBoxInfoXml($xmlStr) {
    $clean = preg_replace('/xmlns[^=]*="[^"]*"/i', '', $xmlStr);
    $clean = preg_replace('/[a-zA-Z0-9]+:([a-zA-Z0-9]+)/', '$1', $clean);
    
    $name = extractXmlTag($clean, 'Name');
    $hw = extractXmlTag($clean, 'HW');
    $version = extractXmlTag($clean, 'Version');
    $revision = extractXmlTag($clean, 'Revision');
    $serial = extractXmlTag($clean, 'Serial');
    $oem = strtolower(extractXmlTag($clean, 'OEM'));
    $lang = extractXmlTag($clean, 'Lang');
    $annex = extractXmlTag($clean, 'Annex');
    $country = extractXmlTag($clean, 'Country');

    $isRetail = ($oem === 'avm');
    $brandingLabel = match ($oem) {
        'avm' => 'Unbranded / Retail (Freie Handelsware)',
        '1und1' => '1&1 Branded (HomeServer)',
        'kdg' => 'Vodafone / Kabel Deutschland (Leihgerät)',
        'otwo' => 'O2 Telefónica Branded',
        'lgi' => 'Unitymedia / Liberty Global',
        'avme' => 'International / A-CH Retail',
        'ewe' => 'EWE TEL Branded',
        default => "Custom / Unknown OEM ({$oem})"
    };

    return [
        'name' => $name,
        'hardwareRevision' => $hw,
        'firmwareVersion' => $version,
        'firmwareRevision' => $revision,
        'serial' => $serial,
        'oem' => $oem,
        'brandingLabel' => $brandingLabel,
        'isRetail' => $isRetail,
        'language' => $lang,
        'annex' => $annex,
        'country' => $country
    ];
}

function extractXmlTag($xml, $tag) {
    if (preg_match("/<{$tag}>(.*?)<\/{$tag}>/is", $xml, $m)) {
        return trim($m[1]);
    }
    return '';
}
