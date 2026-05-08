<?php
require_once __DIR__ . '/includes/session.php';
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/csrf.php';

// Redirect if logged in
if (!empty($_SESSION['user_id'])) {
    header('Location: /public/home.php');
    exit;
}

$errors = [];
$name = '';
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf($_POST['csrf'] ?? '')) $errors[] = 'Invalid CSRF token.';

    $name  = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $pass  = $_POST['password'] ?? '';
    $pass2 = $_POST['password_confirm'] ?? '';

    if ($name === '' || mb_strlen($name) < 2) $errors[] = 'Name is required (min 2 chars).';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
    if (strlen($pass) < 8) $errors[] = 'Password must be at least 8 characters.';
    if ($pass !== $pass2) $errors[] = 'Password confirmation does not match.';

    if (!$errors) {
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        if ($stmt->fetch()) $errors[] = 'This email is already registered.';
        else {
            $hash = password_hash($pass, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
            $stmt->execute([$name, $email, $hash]);

            $_SESSION['user_id'] = (int)$pdo->lastInsertId();
            $_SESSION['name'] = $name;

            header('Location: /public/home.php');
            exit;
        }
    }
}
?>

<?php include __DIR__ . '/includes/header.php'; ?>



<div class="d-flex align-items-center justify-content-center py-5">
    <div class="col-11 col-sm-8 col-md-6 col-lg-5">
        <div class="card register-card p-0">
            <div class="card-header register-header text-center py-3">
                <i class="bi bi-person-plus-fill" style="font-size:2rem;"></i>
                <div>Create Student Account</div>
            </div>
            <div class="card-body p-4">
                <?php if ($errors): ?>
                    <div class="alert alert-danger">
                        <ul class="mb-0">
                            <?php foreach ($errors as $e): ?>
                                <li><?php echo htmlspecialchars($e); ?></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                <?php endif; ?>

                <form method="post" novalidate>
                    <input type="hidden" name="csrf" value="<?php echo htmlspecialchars(csrf_token()); ?>">

                    <div class="mb-3">
                        <label class="form-label text-kids">Name</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-person-fill"></i></span>
                            <input name="name" class="form-control" value="<?php echo htmlspecialchars($name); ?>" placeholder="Enter your name" required>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-kids">Email</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-envelope-fill"></i></span>
                            <input name="email" type="email" class="form-control" value="<?php echo htmlspecialchars($email); ?>" placeholder="Enter your email" required>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-kids">Password</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                            <input name="password" type="password" class="form-control" minlength="8" placeholder="Enter password" required>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-kids">Confirm Password</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-check-circle-fill"></i></span>
                            <input name="password_confirm" type="password" class="form-control" minlength="8" placeholder="Confirm password" required>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-primary w-100 py-2">Register</button>
                </form>

                <div class="text-center mt-3">
                    <small style="color: white;">
                        Already have an account? 
                        <a href="/public/index.php" class="fw-semibold text-decoration-none text-kids">Login</a>
                    </small>
                </div>
            </div>
        </div>
    </div>
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
<?php include __DIR__ . '/includes/footer.php'; ?>
