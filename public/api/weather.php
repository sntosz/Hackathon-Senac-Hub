<?php
header('Content-Type: application/json');

$city = $_GET['city'] ?? null;
$date = $_GET['date'] ?? null;

if (!$city) {
    http_response_code(400);
    echo json_encode(['error' => 'Cidade é obrigatória']);
    exit;
}

try {
    // 1. Geocoding
    $geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" . urlencode($city) . "&count=1&language=pt";
    $geoResponse = file_get_contents($geoUrl);
    if ($geoResponse === false) throw new Exception("Falha ao buscar geocoding");
    $geoData = json_decode($geoResponse, true);

    if (empty($geoData['results'])) {
        http_response_code(404);
        echo json_encode(['error' => 'Cidade não encontrada']);
        exit;
    }

    $result = $geoData['results'][0];
    $latitude = $result['latitude'];
    $longitude = $result['longitude'];
    $name = $result['name'];
    $country = $result['country'];

    // 2. Weather Forecast
    $weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=$latitude&longitude=$longitude&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,windspeed_10m_max&timezone=auto&forecast_days=16";
    $weatherResponse = file_get_contents($weatherUrl);
    if ($weatherResponse === false) throw new Exception("Falha ao buscar clima");
    $weatherData = json_decode($weatherResponse, true);

    $dayIndex = 0;
    if ($date && isset($weatherData['daily']['time'])) {
        $foundIndex = array_search($date, $weatherData['daily']['time']);
        if ($foundIndex !== false) {
            $dayIndex = $foundIndex;
        }
    }

    $daily = $weatherData['daily'];
    $weatherCode = $daily['weathercode'][$dayIndex];

    function mapWeatherCode($code) {
        if ($code === 0) return "ensolarado";
        if ($code <= 3) return "parcialmente nublado";
        if ($code <= 49) return "nublado";
        if ($code <= 69) return "chuvoso";
        if ($code <= 79) return "neve";
        if ($code <= 99) return "tempestade";
        return "desconhecido";
    }

    $condition = mapWeatherCode($weatherCode);

    echo json_encode([
        'city' => $name,
        'country' => $country,
        'latitude' => $latitude,
        'longitude' => $longitude,
        'date' => $daily['time'][$dayIndex],
        'weather' => [
            'temperatureMax' => $daily['temperature_2m_max'][$dayIndex],
            'temperatureMin' => $daily['temperature_2m_min'][$dayIndex],
            'precipitationProbability' => $daily['precipitation_probability_max'][$dayIndex],
            'windSpeed' => $daily['windspeed_10m_max'][$dayIndex],
            'condition' => $condition,
            'weatherCode' => $weatherCode
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao buscar dados do clima: ' . $e->getMessage()]);
}
