# Migração para Vanilla PHP + JS

Este diretório contém a versão reescrita da aplicação "Turismo Acessível" usando apenas PHP e JavaScript puro, sem frameworks.

## Pré-requisitos

- PHP 8.0 ou superior
- Extensão `php-sqlite3` ativada
- Extensão `php-curl` (para chamadas de API externas)

## Instalação

1. Clone o repositório.
2. Navegue até a pasta raiz.
3. Inicialize o banco de dados SQLite:
   ```bash
   php database/init_db.php
   ```

## Executando o Servidor

Para iniciar o servidor de desenvolvimento embutido do PHP:

```bash
php -S localhost:8000 -t public
```

Acesse `http://localhost:8000` no seu navegador.

## Estrutura de Arquivos

- `public/`: Diretório raiz do servidor web.
  - `index.php`: Ponto de entrada da aplicação (Single Page Application).
  - `api/`: Endpoints da API Backend.
    - `establishments.php`: CRUD de estabelecimentos.
    - `attractions.php`: CRUD de atrações.
    - `weather.php`: Proxy para API de clima.
    - `packing.php`: Lógica de recomendação de malas.
  - `css/`: Estilos CSS.
  - `js/`: Scripts JavaScript do frontend.
  - `includes/`: Scripts PHP auxiliares (conexão DB).
- `database/`: Scripts e arquivos de banco de dados.

## Funcionalidades

1. **Scanner de QR Code**: Lê códigos QR para buscar informações de atrações turísticas.
2. **Minha Mala**: Recomenda itens para levar em viagens com base no clima e destino.
3. **Acessibilidade**: Text-to-Speech (TTS) integrado para descrever ações e conteúdos.
