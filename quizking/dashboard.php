<?php
session_start();
if (!isset($_SESSION["user_id"])) {
    header("Location: index.html");
    exit;
}
?>
<!DOCTYPE html>
<html>
<head><title>Dashboard – Quiz King</title></head>
<body>
  <h1>Welcome, <?= htmlspecialchars($_SESSION["user_name"]) ?>! 👑</h1>
  <a href="logout.php">Sign Out</a>
</body>
</html>