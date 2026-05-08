<?php
require_once __DIR__ . '/includes/session.php';
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/csrf.php';

// Already logged-in?
if (!empty($_SESSION['user_id'])) {
    header('Location: /home.php');
    exit;
}

$errors = [];
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf($_POST['csrf'] ?? '')) $errors[] = 'Invalid CSRF token.';

    $email = trim($_POST['email'] ?? '');
    $pass  = $_POST['password'] ?? '';

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
    if ($pass === '') $errors[] = 'Password is required.';

    if (!$errors) {
        $stmt = $pdo->prepare('SELECT id, name, password FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($pass, $user['password'])) {
            $_SESSION['user_id'] = (int)$user['id'];
            $_SESSION['name']    = $user['name'];

            header('Location: /home.php');
            exit;
        } else {
            $errors[] = 'Invalid email or password.';
        }
    }
}
?>
<?php include __DIR__ . '/includes/header.php'; ?>



<div class="d-flex align-items-center justify-content-center py-5">
    <div class="col-11 col-sm-8 col-md-6 col-lg-5">
        <div class="card login-card p-0">
            <div class="card-header login-header text-center py-3">
                <i class="bi bi-person-circle" style="font-size:2rem;"></i>
                <div>Student Login</div>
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
                        <label class="form-label text-kids">Email</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-envelope-fill"></i></span>
                            <input name="email" type="email" class="form-control" required value="<?php echo htmlspecialchars($email); ?>" placeholder="Enter your email">
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-kids">Password</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                            <input name="password" type="password" class="form-control" required placeholder="Enter your password">
                        </div>
                    </div>

                    <button class="btn btn-primary w-100 py-2" type="submit">Login</button>
                </form>

               <div class="text-center mt-4">

              <div class="text-center mt-4 fun-links">
                  <small class="me-3">
                  <a href="/public/register.php" class="fun-link register-link">Register</a>
                            </small>
                  
                  <small>
                      <a href="/forgot_password.php" class="fun-link">Forgot Password?</a>
                  </small>
              </div>



            </div>
        </div>
    </div>
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
<?php include __DIR__ . '/includes/footer.php'; ?>
