<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="<?php echo $site_name; ?> - <?php echo isset($page_description) ? $page_description : $site_tagline; ?>">
    <title><?php echo isset($page_title) ? $page_title . ' | ' : ''; ?><?php echo $site_name; ?></title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- Promotional Banner -->
    <div class="promo-banner">
        <p>✨ Grand Opening Special: 20% off all services this month! <a href="contact.php">Book Now</a></p>
        <button class="promo-close" aria-label="Close banner">&times;</button>
    </div>

    <header class="main-header">
        <div class="container">
            <a href="index.php" class="logo"><?php echo $site_name; ?></a>
            <button class="nav-toggle" aria-label="Toggle menu">
                <span></span><span></span><span></span>
            </button>
            <nav class="main-nav">
                <ul>
                    <li><a href="index.php">Home</a></li>
                    <li><a href="beauty-spa.php">Beauty Spa</a></li>
                    <li><a href="mini-mart.php">Mini Mart</a></li>
                    <li><a href="gym.php">Gym</a></li>
                    <li><a href="real-estate.php">Real Estate</a></li>
                    <li><a href="about.php">About</a></li>
                    <li><a href="contact.php" class="nav-cta">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main>
