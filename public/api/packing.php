<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

$city = $input['city'] ?? '';
$country = $input['country'] ?? '';
$date = $input['date'] ?? '';
$weather = $input['weather'] ?? null;

if (!$weather) {
    http_response_code(400);
    echo json_encode(['error' => 'Weather data is required']);
    exit;
}

$CULTURAL_TIPS = [
    "united arab emirates" => [
        "Vista roupas modestas em locais públicos, cobrindo ombros e joelhos",
        "Sexta-feira é dia sagrado, muitos locais abrem mais tarde",
        "Gorjetas de 10% são comuns em restaurantes",
    ],
    "japan" => [
        "Tire os sapatos antes de entrar em templos e casas",
        "Evite falar alto em transporte público",
        "Leve dinheiro em espécie, muitos locais não aceitam cartão",
    ],
    "brazil" => [
        "Protetor solar é essencial mesmo em dias nublados",
        "Evite exibir objetos de valor em locais turísticos",
        "Experimente a culinária local em restaurantes por quilo",
    ],
    "france" => [
        "Cumprimente sempre com Bonjour ao entrar em estabelecimentos",
        "Museus costumam fechar às terças-feiras",
        "Gorjeta já está inclusa na conta, mas arredondar é educado",
    ],
    "italy" => [
        "Vista-se adequadamente para visitar igrejas",
        "O almoço é a refeição principal, jantar começa após 20h",
        "Cappuccino só se toma pela manhã na cultura italiana",
    ],
    "default" => [
        "Pesquise os costumes locais antes de viajar",
        "Tenha sempre uma cópia dos documentos importantes",
        "Informe seu banco sobre a viagem para evitar bloqueio do cartão",
    ],
];

function getWeatherConditionPt($condition) {
    $conditions = [
        "clear" => "céu limpo",
        "partly cloudy" => "parcialmente nublado",
        "cloudy" => "nublado",
        "overcast" => "encoberto",
        "rain" => "chuva",
        "light rain" => "chuva leve",
        "heavy rain" => "chuva forte",
        "thunderstorm" => "tempestade",
        "snow" => "neve",
        "fog" => "neblina",
        "ensolarado" => "ensolarado",
        "chuvoso" => "chuvoso"
    ];
    return $conditions[strtolower($condition)] ?? $condition;
}

$items = [];
$temperatureMax = $weather['temperatureMax'];
$temperatureMin = $weather['temperatureMin'];
$precipitationProbability = $weather['precipitationProbability'];
$windSpeed = $weather['windSpeed'];
$avgTemp = ($temperatureMax + $temperatureMin) / 2;

// Documentos
$items[] = ["name" => "Passaporte e cópias", "reason" => "Documento essencial para viagens internacionais", "priority" => "essencial", "category" => "documento"];
$items[] = ["name" => "Seguro viagem", "reason" => "Proteção em caso de emergências médicas", "priority" => "essencial", "category" => "documento"];

// Eletrônicos
$items[] = ["name" => "Carregador portátil", "reason" => "Manter celular carregado para apps de acessibilidade", "priority" => "essencial", "category" => "eletronico"];
$items[] = ["name" => "Adaptador de tomada universal", "reason" => "Tomadas podem ser diferentes no destino", "priority" => "essencial", "category" => "eletronico"];
$items[] = ["name" => "Fones de ouvido", "reason" => "Para ouvir descrições de áudio e navegação", "priority" => "essencial", "category" => "eletronico"];

// Temperatura
if ($avgTemp >= 30) {
    $items[] = ["name" => "Roupas leves e claras", "reason" => "Temperaturas altas de até {$temperatureMax}°C", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Protetor solar FPS 50+", "reason" => "Proteção contra queimaduras solares", "priority" => "essencial", "category" => "saude"];
    $items[] = ["name" => "Chapéu ou boné", "reason" => "Proteção para cabeça contra sol forte", "priority" => "essencial", "category" => "acessorio"];
    $items[] = ["name" => "Garrafa de água reutilizável", "reason" => "Hidratação constante em clima quente", "priority" => "essencial", "category" => "outro"];
    $items[] = ["name" => "Óculos de sol", "reason" => "Proteção para os olhos em dias ensolarados", "priority" => "recomendado", "category" => "acessorio"];
} elseif ($avgTemp >= 20) {
    $items[] = ["name" => "Roupas leves e uma blusa de manga longa", "reason" => "Clima agradável entre {$temperatureMin}°C e {$temperatureMax}°C", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Protetor solar FPS 30", "reason" => "Proteção básica contra sol", "priority" => "recomendado", "category" => "saude"];
} elseif ($avgTemp >= 10) {
    $items[] = ["name" => "Casaco médio ou jaqueta", "reason" => "Temperaturas amenas de {$temperatureMin}°C a {$temperatureMax}°C", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Calças compridas", "reason" => "Proteção contra o frio", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Cachecol leve", "reason" => "Proteção extra para pescoço", "priority" => "recomendado", "category" => "acessorio"];
} else {
    $items[] = ["name" => "Casaco grosso de inverno", "reason" => "Frio intenso com mínima de {$temperatureMin}°C", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Luvas térmicas", "reason" => "Proteção para as mãos contra o frio", "priority" => "essencial", "category" => "acessorio"];
    $items[] = ["name" => "Gorro ou touca", "reason" => "Manter a cabeça aquecida", "priority" => "essencial", "category" => "acessorio"];
    $items[] = ["name" => "Cachecol grosso", "reason" => "Proteção essencial para pescoço", "priority" => "essencial", "category" => "acessorio"];
    $items[] = ["name" => "Botas impermeáveis", "reason" => "Proteção contra frio e umidade", "priority" => "essencial", "category" => "roupa"];
    $items[] = ["name" => "Meias térmicas", "reason" => "Manter os pés aquecidos", "priority" => "recomendado", "category" => "roupa"];
}

// Chuva
if ($precipitationProbability > 50) {
    $items[] = ["name" => "Guarda-chuva compacto", "reason" => "{$precipitationProbability}% de chance de chuva", "priority" => "essencial", "category" => "acessorio"];
    $items[] = ["name" => "Capa de chuva leve", "reason" => "Proteção extra contra chuva", "priority" => "recomendado", "category" => "roupa"];
} elseif ($precipitationProbability > 20) {
    $items[] = ["name" => "Guarda-chuva compacto", "reason" => "{$precipitationProbability}% de chance de chuva", "priority" => "recomendado", "category" => "acessorio"];
}

// Vento
if ($windSpeed > 30) {
    $items[] = ["name" => "Corta-vento", "reason" => "Ventos fortes de {$windSpeed} km/h previstos", "priority" => "essencial", "category" => "roupa"];
} elseif ($windSpeed > 15) {
    $items[] = ["name" => "Jaqueta leve", "reason" => "Ventos moderados de {$windSpeed} km/h", "priority" => "recomendado", "category" => "roupa"];
}

// Saúde
$items[] = ["name" => "Kit de primeiros socorros", "reason" => "Medicamentos básicos e curativos", "priority" => "recomendado", "category" => "saude"];
$items[] = ["name" => "Medicamentos de uso contínuo", "reason" => "Nunca esqueça seus remédios pessoais", "priority" => "essencial", "category" => "saude"];

// Dicas culturais
$countryLower = strtolower($country);
$tips = $CULTURAL_TIPS[$countryLower] ?? $CULTURAL_TIPS["default"];

// Resumo
$conditionPt = getWeatherConditionPt($weather['condition']);
$rainMsg = $precipitationProbability > 50 ? "Prepare-se para chuva." : ($precipitationProbability > 20 ? "Pode chover, leve proteção." : "Tempo seco previsto.");
$summary = "O clima em {$city} estará {$conditionPt} com temperaturas entre {$temperatureMin}°C e {$temperatureMax}°C. {$rainMsg}";

echo json_encode(['items' => $items, 'tips' => $tips, 'summary' => $summary]);
