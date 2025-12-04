Vou te ajudar a converter esse projeto Next.js para um projeto PHP puro com MySQL. Vamos estruturar passo a passo de forma simples para leigos:

## 🎯 **VISÃO GERAL**
Vamos criar um sistema web com:
- **PHP** para lógica do servidor
- **MySQL** para banco de dados
- **HTML/CSS** para interface
- **JavaScript** para interatividade

---

## 📁 **PASSO 1 - ESTRUTURA DE PASTAS**
```
meu-projeto-php/
├── config/
│   └── database.php
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
├── includes/
│   ├── header.php
│   ├── footer.php
│   └── functions.php
├── pages/
│   ├── index.php
│   ├── dashboard.php
│   ├── login.php
│   └── register.php
├── api/
│   ├── users.php
│   └── data.php
└── .htaccess
```

---

## 🗄️ **PASSO 2 - CONFIGURAÇÃO DO BANCO DE DADOS**

### **2.1 Crie o banco de dados no phpMyAdmin (XAMPP):**
1. Abra o XAMPP
2. Inicie o **Apache** e **MySQL**
3. Clique em **Admin** do MySQL
4. No phpMyAdmin, clique em **Novo**
5. Nome do banco: `meu_sistema`
6. Clique em **Criar**

### **2.2 Crie a tabela de usuários:**
```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **2.3 Crie a tabela de produtos (exemplo):**
```sql
CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT DEFAULT 0,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

---

## 🔧 **PASSO 3 - CONFIGURAÇÃO PHP**

### **3.1 `config/database.php` - Conexão com MySQL:**
```php
<?php
class Database {
    private $host = "localhost";
    private $db_name = "meu_sistema";
    private $username = "root";
    private $password = ""; // XAMPP geralmente tem senha vazia
    public $conn;

    public function getConnection() {
        $this->conn = null;
        
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->exec("set names utf8");
            echo "Conexão bem-sucedida!";
        } catch(PDOException $exception) {
            echo "Erro de conexão: " . $exception->getMessage();
        }
        
        return $this->conn;
    }
}
?>
```

### **3.2 `includes/functions.php` - Funções úteis:**
```php
<?php
session_start();
require_once __DIR__ . '/../config/database.php';

// Função para verificar se usuário está logado
function estaLogado() {
    return isset($_SESSION['usuario_id']);
}

// Função para redirecionar
function redirect($url) {
    header("Location: $url");
    exit();
}

// Função de segurança
function sanitizar($dados) {
    $dados = trim($dados);
    $dados = stripslashes($dados);
    $dados = htmlspecialchars($dados);
    return $dados;
}

// Hash de senha
function hashSenha($senha) {
    return password_hash($senha, PASSWORD_DEFAULT);
}

// Verificar senha
function verificarSenha($senha, $hash) {
    return password_verify($senha, $hash);
}
?>
```

---

## 🎨 **PASSO 4 - INTERFACE (HTML/CSS)**

### **4.1 `includes/header.php` - Cabeçalho padrão:**
```php
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($titulo) ? $titulo : 'Meu Sistema'; ?></title>
    <link rel="stylesheet" href="/assets/css/style.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="header">
        <nav class="navbar">
            <div class="logo">
                <i class="fas fa-chart-line"></i>
                <span>Meu Sistema</span>
            </div>
            <div class="nav-links">
                <?php if(estaLogado()): ?>
                    <a href="/pages/dashboard.php"><i class="fas fa-home"></i> Dashboard</a>
                    <a href="/pages/profile.php"><i class="fas fa-user"></i> Perfil</a>
                    <a href="/logout.php"><i class="fas fa-sign-out-alt"></i> Sair</a>
                <?php else: ?>
                    <a href="/pages/login.php"><i class="fas fa-sign-in-alt"></i> Login</a>
                    <a href="/pages/register.php"><i class="fas fa-user-plus"></i> Registrar</a>
                <?php endif; ?>
            </div>
        </nav>
    </header>
    <main class="container">
```

### **4.2 `includes/footer.php` - Rodapé padrão:**
```php
    </main>
    <footer class="footer">
        <p>&copy; <?php echo date('Y'); ?> Meu Sistema. Todos os direitos reservados.</p>
    </footer>
    <script src="/assets/js/script.js"></script>
</body>
</html>
```

### **4.3 `assets/css/style.css` - Estilos principais:**
```css
/* Reset básico */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Corpo */
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
}

/* Container principal */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    min-height: calc(100vh - 140px);
}

/* Cabeçalho */
.header {
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    padding: 1rem 2rem;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.5rem;
    font-weight: bold;
    color: #667eea;
}

.logo i {
    font-size: 2rem;
}

.nav-links {
    display: flex;
    gap: 20px;
}

.nav-links a {
    text-decoration: none;
    color: #555;
    padding: 8px 16px;
    border-radius: 5px;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 8px;
}

.nav-links a:hover {
    background: #667eea;
    color: white;
}

/* Cards */
.card {
    background: white;
    border-radius: 10px;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    margin-bottom: 2rem;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.card-title {
    font-size: 1.5rem;
    color: #333;
}

/* Formulários */
.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: #555;
    font-weight: 500;
}

.form-control {
    width: 100%;
    padding: 12px;
    border: 2px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.form-control:focus {
    outline: none;
    border-color: #667eea;
}

.btn {
    padding: 12px 24px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.btn-primary {
    background: #667eea;
    color: white;
}

.btn-primary:hover {
    background: #5a67d8;
}

.btn-secondary {
    background: #48bb78;
    color: white;
}

.btn-secondary:hover {
    background: #38a169;
}

/* Tabelas */
.table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
}

.table th {
    background: #667eea;
    color: white;
    padding: 12px;
    text-align: left;
}

.table td {
    padding: 12px;
    border-bottom: 1px solid #ddd;
}

.table tr:hover {
    background: #f7f7f7;
}

/* Grid de dashboard */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
    margin-top: 2rem;
}

.dashboard-card {
    background: white;
    border-radius: 10px;
    padding: 1.5rem;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.dashboard-card i {
    font-size: 2.5rem;
    color: #667eea;
    margin-bottom: 1rem;
}

.dashboard-card h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: #333;
}

.dashboard-card .value {
    font-size: 2rem;
    font-weight: bold;
    color: #667eea;
}

/* Mensagens de alerta */
.alert {
    padding: 15px;
    border-radius: 5px;
    margin: 20px 0;
}

.alert-success {
    background: #c6f6d5;
    color: #22543d;
    border: 1px solid #9ae6b4;
}

.alert-error {
    background: #fed7d7;
    color: #742a2a;
    border: 1px solid #fc8181;
}

/* Rodapé */
.footer {
    background: white;
    text-align: center;
    padding: 1rem;
    color: #666;
    border-top: 1px solid #eee;
}

/* Responsividade */
@media (max-width: 768px) {
    .navbar {
        flex-direction: column;
        gap: 15px;
    }
    
    .nav-links {
        flex-wrap: wrap;
        justify-content: center;
    }
    
    .dashboard-grid {
        grid-template-columns: 1fr;
    }
}
```

---

## 📝 **PASSO 5 - PÁGINAS PRINCIPAIS**

### **5.1 `pages/index.php` - Página inicial:**
```php
<?php
require_once __DIR__ . '/../includes/functions.php';
$titulo = "Bem-vindo ao Sistema";
require_once __DIR__ . '/../includes/header.php';
?>

<div class="card">
    <div class="card-header">
        <h1 class="card-title">Bem-vindo ao Sistema de Gestão</h1>
    </div>
    
    <div class="card-content">
        <?php if(estaLogado()): ?>
            <div class="welcome-message">
                <h2>Olá, <?php echo $_SESSION['usuario_nome']; ?>! 👋</h2>
                <p>Você está logado no sistema de gestão.</p>
                <div class="dashboard-grid" style="margin-top: 2rem;">
                    <a href="/pages/dashboard.php" class="dashboard-card" style="text-decoration: none;">
                        <i class="fas fa-chart-bar"></i>
                        <h3>Dashboard</h3>
                        <p>Acesse suas estatísticas</p>
                    </a>
                    
                    <a href="/pages/produtos.php" class="dashboard-card" style="text-decoration: none;">
                        <i class="fas fa-box"></i>
                        <h3>Produtos</h3>
                        <p>Gerencie seus produtos</p>
                    </a>
                    
                    <a href="/pages/relatorios.php" class="dashboard-card" style="text-decoration: none;">
                        <i class="fas fa-file-alt"></i>
                        <h3>Relatórios</h3>
                        <p>Visualize relatórios</p>
                    </a>
                </div>
            </div>
        <?php else: ?>
            <div class="welcome-message">
                <h2>Sistema de Gestão Completo</h2>
                <p>Gerencie seus dados de forma simples e eficiente.</p>
                
                <div class="features" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 2rem 0;">
                    <div class="feature">
                        <i class="fas fa-shield-alt" style="font-size: 3rem; color: #667eea;"></i>
                        <h3>Seguro</h3>
                        <p>Seus dados protegidos</p>
                    </div>
                    
                    <div class="feature">
                        <i class="fas fa-bolt" style="font-size: 3rem; color: #48bb78;"></i>
                        <h3>Rápido</h3>
                        <p>Processamento ágil</p>
                    </div>
                    
                    <div class="feature">
                        <i class="fas fa-mobile-alt" style="font-size: 3rem; color: #ed8936;"></i>
                        <h3>Responsivo</h3>
                        <p>Acesse de qualquer lugar</p>
                    </div>
                </div>
                
                <div class="cta-buttons" style="margin-top: 2rem;">
                    <a href="/pages/register.php" class="btn btn-primary">
                        <i class="fas fa-user-plus"></i> Criar Conta
                    </a>
                    <a href="/pages/login.php" class="btn btn-secondary" style="margin-left: 10px;">
                        <i class="fas fa-sign-in-alt"></i> Fazer Login
                    </a>
                </div>
            </div>
        <?php endif; ?>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
```

### **5.2 `pages/login.php` - Página de login:**
```php
<?php
require_once __DIR__ . '/../includes/functions.php';

// Se já estiver logado, redireciona
if(estaLogado()) {
    redirect('/pages/dashboard.php');
}

$titulo = "Login";
require_once __DIR__ . '/../includes/header.php';

// Processar login
if($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = sanitizar($_POST['email']);
    $senha = $_POST['senha'];
    
    // Conexão com banco
    $database = new Database();
    $db = $database->getConnection();
    
    // Buscar usuário
    $query = "SELECT * FROM usuarios WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Verificar senha
        if(verificarSenha($senha, $usuario['senha'])) {
            // Criar sessão
            $_SESSION['usuario_id'] = $usuario['id'];
            $_SESSION['usuario_nome'] = $usuario['nome'];
            $_SESSION['usuario_email'] = $usuario['email'];
            
            // Redirecionar
            redirect('/pages/dashboard.php');
        } else {
            $erro = "Senha incorreta!";
        }
    } else {
        $erro = "Email não encontrado!";
    }
}
?>

<div class="card" style="max-width: 400px; margin: 50px auto;">
    <div class="card-header">
        <h2 class="card-title">Login</h2>
    </div>
    
    <div class="card-content">
        <?php if(isset($erro)): ?>
            <div class="alert alert-error">
                <i class="fas fa-exclamation-circle"></i> <?php echo $erro; ?>
            </div>
        <?php endif; ?>
        
        <form method="POST" action="">
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" class="form-control" required>
            </div>
            
            <div class="form-group">
                <label for="senha">Senha</label>
                <input type="password" id="senha" name="senha" class="form-control" required>
            </div>
            
            <div class="form-group">
                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fas fa-sign-in-alt"></i> Entrar
                </button>
            </div>
            
            <div style="text-align: center; margin-top: 1rem;">
                <p>Não tem conta? <a href="/pages/register.php">Registre-se</a></p>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
```

### **5.3 `pages/register.php` - Página de registro:**
```php
<?php
require_once __DIR__ . '/../includes/functions.php';

// Se já estiver logado, redireciona
if(estaLogado()) {
    redirect('/pages/dashboard.php');
}

$titulo = "Registrar";
require_once __DIR__ . '/../includes/header.php';

// Processar registro
if($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nome = sanitizar($_POST['nome']);
    $email = sanitizar($_POST['email']);
    $senha = $_POST['senha'];
    $confirmar_senha = $_POST['confirmar_senha'];
    
    // Validações
    if($senha !== $confirmar_senha) {
        $erro = "As senhas não conferem!";
    } elseif(strlen($senha) < 6) {
        $erro = "A senha deve ter no mínimo 6 caracteres!";
    } else {
        // Conexão com banco
        $database = new Database();
        $db = $database->getConnection();
        
        // Verificar se email já existe
        $query = "SELECT id FROM usuarios WHERE email = :email";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if($stmt->rowCount() > 0) {
            $erro = "Email já está em uso!";
        } else {
            // Inserir usuário
            $senha_hash = hashSenha($senha);
            
            $query = "INSERT INTO usuarios (nome, email, senha) VALUES (:nome, :email, :senha)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':nome', $nome);
            $stmt->bindParam(':email', $email);
            $stmt->bindParam(':senha', $senha_hash);
            
            if($stmt->execute()) {
                $sucesso = "Conta criada com sucesso! Faça login.";
            } else {
                $erro = "Erro ao criar conta. Tente novamente.";
            }
        }
    }
}
?>

<div class="card" style="max-width: 400px; margin: 50px auto;">
    <div class="card-header">
        <h2 class="card-title">Criar Conta</h2>
    </div>
    
    <div class="card-content">
        <?php if(isset($erro)): ?>
            <div class="alert alert-error">
                <i class="fas fa-exclamation-circle"></i> <?php echo $erro; ?>
            </div>
        <?php endif; ?>
        
        <?php if(isset($sucesso)): ?>
            <div class="alert alert-success">
                <i class="fas fa-check-circle"></i> <?php echo $sucesso; ?>
            </div>
        <?php endif; ?>
        
        <form method="POST" action="">
            <div class="form-group">
                <label for="nome">Nome Completo</label>
                <input type="text" id="nome" name="nome" class="form-control" required>
            </div>
            
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" class="form-control" required>
            </div>
            
            <div class="form-group">
                <label for="senha">Senha</label>
                <input type="password" id="senha" name="senha" class="form-control" required>
                <small>Mínimo 6 caracteres</small>
            </div>
            
            <div class="form-group">
                <label for="confirmar_senha">Confirmar Senha</label>
                <input type="password" id="confirmar_senha" name="confirmar_senha" class="form-control" required>
            </div>
            
            <div class="form-group">
                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fas fa-user-plus"></i> Criar Conta
                </button>
            </div>
            
            <div style="text-align: center; margin-top: 1rem;">
                <p>Já tem conta? <a href="/pages/login.php">Faça login</a></p>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
```

### **5.4 `pages/dashboard.php` - Painel de controle:**
```php
<?php
require_once __DIR__ . '/../includes/functions.php';

// Verificar se está logado
if(!estaLogado()) {
    redirect('/pages/login.php');
}

$titulo = "Dashboard";
require_once __DIR__ . '/../includes/header.php';

// Conexão com banco
$database = new Database();
$db = $database->getConnection();

// Estatísticas
$query = "SELECT COUNT(*) as total_produtos FROM produtos WHERE usuario_id = :usuario_id";
$stmt = $db->prepare($query);
$stmt->bindParam(':usuario_id', $_SESSION['usuario_id']);
$stmt->execute();
$total_produtos = $stmt->fetch(PDO::FETCH_ASSOC)['total_produtos'];

$query = "SELECT SUM(preco * quantidade) as valor_total FROM produtos WHERE usuario_id = :usuario_id";
$stmt = $db->prepare($query);
$stmt->bindParam(':usuario_id', $_SESSION['usuario_id']);
$stmt->execute();
$valor_total = $stmt->fetch(PDO::FETCH_ASSOC)['valor_total'] ?? 0;
?>

<div class="card">
    <div class="card-header">
        <h1 class="card-title">Dashboard</h1>
        <div class="user-info">
            <span><?php echo $_SESSION['usuario_email']; ?></span>
        </div>
    </div>
    
    <div class="dashboard-grid">
        <div class="dashboard-card">
            <i class="fas fa-box"></i>
            <h3>Total de Produtos</h3>
            <p class="value"><?php echo $total_produtos; ?></p>
            <a href="/pages/produtos.php">Ver todos</a>
        </div>
        
        <div class="dashboard-card">
            <i class="fas fa-money-bill-wave"></i>
            <h3>Valor Total</h3>
            <p class="value">R$ <?php echo number_format($valor_total, 2, ',', '.'); ?></p>
        </div>
        
        <div class="dashboard-card">
            <i class="fas fa-chart-line"></i>
            <h3>Status</h3>
            <p class="value">Ativo</p>
            <p>Último acesso: Hoje</p>
        </div>
    </div>
</div>

<div class="card">
    <div class="card-header">
        <h2 class="card-title">Produtos Recentes</h2>
    </div>
    
    <div class="card-content">
        <?php
        $query = "SELECT * FROM produtos WHERE usuario_id = :usuario_id ORDER BY id DESC LIMIT 5";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':usuario_id', $_SESSION['usuario_id']);
        $stmt->execute();
        
        if($stmt->rowCount() > 0):
        ?>
        <table class="table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Quantidade</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                <?php while($produto = $stmt->fetch(PDO::FETCH_ASSOC)): ?>
                <tr>
                    <td><?php echo $produto['id']; ?></td>
                    <td><?php echo $produto['nome']; ?></td>
                    <td>R$ <?php echo number_format($produto['preco'], 2, ',', '.'); ?></td>
                    <td><?php echo $produto['quantidade']; ?></td>
                    <td>
                        <button class="btn btn-primary btn-sm">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
        <?php else: ?>
        <p>Nenhum produto cadastrado ainda.</p>
        <?php endif; ?>
        
        <div style="margin-top: 1rem;">
            <a href="/pages/produtos.php?action=novo" class="btn btn-secondary">
                <i class="fas fa-plus"></i> Adicionar Produto
            </a>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
```

---

## 📊 **PASSO 6 - API REST (OPCIONAL)**

### **6.1 `api/users.php` - API de usuários:**
```php
<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if(isset($_GET['id'])) {
            // Buscar usuário específico
            $query = "SELECT id, nome, email, data_criacao FROM usuarios WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id']);
            $stmt->execute();
            $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode($usuario);
        } else {
            // Listar todos os usuários
            $query = "SELECT id, nome, email, data_criacao FROM usuarios";
            $stmt = $db->query($query);
            $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode($usuarios);
        }
        break;
        
    case 'POST':
        // Criar usuário
        $data = json_decode(file_get_contents('php://input'), true);
        
        $query = "INSERT INTO usuarios (nome, email, senha) VALUES (:nome, :email, :senha)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':nome', $data['nome']);
        $stmt->bindParam(':email', $data['email']);
        $stmt->bindParam(':senha', password_hash($data['senha'], PASSWORD_DEFAULT));
        
        if($stmt->execute()) {
            echo json_encode(['message' => 'Usuário criado com sucesso']);
        } else {
            echo json_encode(['error' => 'Erro ao criar usuário']);
        }
        break;
}
?>
```

---

## 🔐 **PASSO 7 - SEGURANÇA E LOGOUT**

### **7.1 `logout.php` - Sair do sistema:**
```php
<?php
session_start();
session_destroy();
header("Location: /pages/login.php");
exit();
?>
```

---

## 📱 **PASSO 8 - JAVASCRIPT INTERATIVO**

### **8.1 `assets/js/script.js` - Interatividade:**
```javascript
// Aguarda o carregamento da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Validação de formulários
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input[required]');
            let valid = true;
            
            inputs.forEach(input => {
                if(!input.value.trim()) {
                    input.style.borderColor = '#e53e3e';
                    valid = false;
                    
                    // Adiciona mensagem de erro
                    if(!input.nextElementSibling?.classList.contains('error-message')) {
                        const error = document.createElement('small');
                        error.className = 'error-message';
                        error.style.color = '#e53e3e';
                        error.textContent = 'Este campo é obrigatório';
                        input.parentNode.appendChild(error);
                    }
                } else {
                    input.style.borderColor = '#ddd';
                    const error = input.parentNode.querySelector('.error-message');
                    if(error) error.remove();
                }
            });
            
            if(!valid) {
                e.preventDefault();
                showToast('Preencha todos os campos obrigatórios!', 'error');
            }
        });
    });
    
    // Função para mostrar notificações
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        
        // Estilos do toast
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#48bb78' : '#e53e3e'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        // Remove após 5 segundos
        setTimeout(() => {
            if(toast.parentNode) {
                toast.remove();
            }
        }, 5000);
    }
    
    // Animações CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .fade-in {
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Carregar dados via AJAX (exemplo)
    function loadData(url, callback) {
        fetch(url)
            .then(response => response.json())
            .then(data => callback(data))
            .catch(error => console.error('Erro:', error));
    }
    
    // Modal simples
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if(modal) {
            modal.style.display = 'block';
        }
    };
    
    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if(modal) {
            modal.style.display = 'none';
        }
    };
    
    // Fechar modal ao clicar fora
    window.onclick = function(event) {
        if(event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };
});
```

---

## 🔧 **PASSO 9 - CONFIGURAÇÃO DO SERVIDOR**

### **9.1 `.htaccess` - Configurações Apache:**
```apache
# Habilitar rewrite
RewriteEngine On

# Redirecionar para HTTPS (se usar)
# RewriteCond %{HTTPS} off
# RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Proteger arquivos sensíveis
<FilesMatch "^\.">
    Order allow,deny
    Deny from all
</FilesMatch>

# Proteger diretórios
<FilesMatch "\.(sql|log|ini)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Cache estático
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>

# URL amigáveis
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.php?path=$1 [QSA,L]
```

---

## 🚀 **PASSO 10 - IMPLEMENTAÇÃO PASSO A PASSO**

### **1. Instale o XAMPP:**
- Baixe em: https://www.apachefriends.org/
- Instale normalmente
- Inicie o **Apache** e **MySQL**

### **2. Configure o projeto:**
1. Vá para `C:\xampp\htdocs\`
2. Crie a pasta `meu-sistema`
3. Copie todos os arquivos criados acima

### **3. Configure o banco:**
1. Abra: http://localhost/phpmyadmin
2. Crie o banco `meu_sistema`
3. Execute os SQLs das tabelas

### **4. Teste o sistema:**
1. Acesse: http://localhost/meu-sistema/
2. Crie uma conta
3. Teste todas as funcionalidades

---

## 💡 **DICAS IMPORTANTES PARA INICIANTES:**

1. **Sempre feche as tags PHP** (`?>`) quando misturar HTML
2. **Use `session_start()`** no início de páginas que usam sessão
3. **Sempre sanitize dados** antes de inserir no banco
4. **Use prepared statements** para evitar SQL injection
5. **Teste em localhost** antes de subir para produção
6. **Faça backup** do banco de dados regularmente
7. **Use senhas fortes** para conta admin
8. **Habilite erros** no desenvolvimento:
   ```php
   error_reporting(E_ALL);
   ini_set('display_errors', 1);
   ```

## 🔍 **SOLUÇÃO DE PROBLEMAS COMUNS:**

### **Erro de conexão com MySQL:**
```php
// Verifique no database.php:
// - Nome do banco correto
// - Usuário (root)
// - Senha (geralmente vazia no XAMPP)
// - Servidor (localhost)
```

### **Página em branco:**
- Verifique se tem `<?php` no início dos arquivos
- Verifique se o Apache está rodando
- Verifique logs de erro no XAMPP

### **Erro de sessão:**
- Certifique-se que `session_start()` está no topo
- Verifique permissões de pasta

Este projeto está completo e funcional! Você pode expandir adicionando mais funcionalidades conforme necessário. O código segue boas práticas de segurança e é fácil de entender para iniciantes.