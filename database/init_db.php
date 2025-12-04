<?php
require_once __DIR__ . '/../public/includes/db.php';

$db = getDB();

// Create Establishment table
$db->exec("CREATE TABLE IF NOT EXISTS establishments (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    type TEXT NOT NULL,
    phone TEXT,
    createdAt TEXT,
    updatedAt TEXT
)");

// Create Attraction table
$db->exec("CREATE TABLE IF NOT EXISTS attractions (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    habitat TEXT,
    curiosities TEXT,
    establishmentId TEXT NOT NULL,
    qrCode TEXT NOT NULL,
    createdAt TEXT,
    updatedAt TEXT,
    FOREIGN KEY (establishmentId) REFERENCES establishments(id)
)");

echo "Banco de dados inicializado com sucesso.\n";
