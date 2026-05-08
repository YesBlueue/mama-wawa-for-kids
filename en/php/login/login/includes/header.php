<?php require_once __DIR__ . '/session.php'; ?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>MaMa WaWa</title>
  <!-- Bootstrap 5 CDN -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">

<?php 
  // Get current page name
  $current_page = basename($_SERVER['PHP_SELF']);
?>

<nav class="navbar navbar-expand-lg  border-bottom" sticky-top >
  <div class="container">
    <a class="navbar-brand fw-bold" href="/home.php" style="font-size: large; font-weight:bold; color:red">MaMa WaWa</a>

    <!-- Mobile toggle button -->
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link <?= ($current_page == 'home.php' ? 'active fw-semibold' : '') ?>" href="/home.php">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?= ($current_page == 'about.php' ? 'active fw-semibold' : '') ?>" href="/about.php">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?= ($current_page == 'contact.php' ? 'active fw-semibold' : '') ?>" href="/contact.php">Contact</a>
        </li>
      </ul>

      <?php if ($current_page !== 'index.php' && $current_page !== 'register.php'): ?>
        <div class="d-flex ms-lg-3 mt-2 mt-lg-0">
          <?php if (!empty($_SESSION['user_id'])): ?>
            <span class="me-3">👋 <?php echo htmlspecialchars($_SESSION['name']); ?></span>
            <a class="btn btn-outline-danger btn-sm" href="/private/logout.php">Logout</a>
          <?php else: ?>
            <a class="btn btn-primary btn-sm" href="/private/index.php">Login</a>
          <?php endif; ?>
        </div>
      <?php endif; ?>
    </div>
  </div>
</nav>

<main class="container py-4">
