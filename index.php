<?php 
$page_title = "Your Lifestyle Hub";
$page_description = "Beauty Spa, Mini Mart, Gym & Real Estate - One place for your lifestyle needs";
require_once 'includes/header.php'; 
?>

<!-- Hero Carousel -->
<section class="hero-carousel">
    <div class="hero-slides">
        <div class="hero-slide active" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 100%), url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920')">
            <div class="hero-content">
                <h1>Beauty & <span class="accent">Wellness</span></h1>
                <p>Indulge in premium spa treatments and revitalize your senses</p>
                <a href="beauty-spa.php" class="btn btn-primary">Explore Spa</a>
            </div>
        </div>
        <div class="hero-slide" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 100%), url('https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920')">
            <div class="hero-content">
                <h1>Fresh <span class="accent">Daily</span> Essentials</h1>
                <p>Your neighborhood Mini Mart for groceries and convenience</p>
                <a href="mini-mart.php" class="btn btn-primary">Shop Now</a>
            </div>
        </div>
        <div class="hero-slide" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 100%), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920')">
            <div class="hero-content">
                <h1>Train <span class="accent">Stronger</span></h1>
                <p>State-of-the-art gym facilities for your fitness journey</p>
                <a href="gym.php" class="btn btn-primary">Join Gym</a>
            </div>
        </div>
        <div class="hero-slide" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 100%), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')">
            <div class="hero-content">
                <h1>Find Your <span class="accent">Dream</span> Home</h1>
                <p>Premium real estate solutions for buyers and sellers</p>
                <a href="real-estate.php" class="btn btn-primary">View Listings</a>
            </div>
        </div>
    </div>
    <button class="carousel-prev" aria-label="Previous slide">‹</button>
    <button class="carousel-next" aria-label="Next slide">›</button>
    <div class="carousel-dots"></div>
</section>

<!-- Services Overview -->
<section class="services-overview">
    <div class="container">
        <div class="section-header">
            <span class="section-label">What We Offer</span>
            <h2>Four Pillars of <span class="accent">Lifestyle</span></h2>
            <p>At Ellison, we bring together everything you need under one roof</p>
        </div>
        <div class="services-grid">
            <a href="beauty-spa.php" class="service-card">
                <div class="service-icon">✨</div>
                <h3>Beauty Spa</h3>
                <p>Facial treatments, massages, body wraps & wellness rituals</p>
            </a>
            <a href="mini-mart.php" class="service-card">
                <div class="service-icon">🛒</div>
                <h3>Mini Mart</h3>
                <p>Fresh produce, daily essentials & convenience items</p>
            </a>
            <a href="gym.php" class="service-card">
                <div class="service-icon">💪</div>
                <h3>Gym</h3>
                <p>Fitness equipment, classes & personal training</p>
            </a>
            <a href="real-estate.php" class="service-card">
                <div class="service-icon">🏠</div>
                <h3>Real Estate</h3>
                <p>Buy, sell & rent premium properties</p>
            </a>
        </div>
    </div>
</section>

<!-- Promotional Banner Section -->
<section class="promo-section">
    <div class="container">
        <div class="promo-box">
            <div class="promo-content">
                <h2>New Member Special</h2>
                <p>Get 1 month free when you sign up for Gym + Spa combo. Limited time only.</p>
                <a href="contact.php" class="btn btn-light">Claim Offer</a>
            </div>
            <div class="promo-badge">20% OFF</div>
        </div>
    </div>
</section>

<!-- Features / Why Choose Us -->
<section class="features-section">
    <div class="container">
        <div class="section-header">
            <span class="section-label">Why Ellison</span>
            <h2>One Stop, <span class="accent">Everything</span></h2>
        </div>
        <div class="features-grid">
            <div class="feature-item">
                <div class="feature-num">01</div>
                <h4>Convenience</h4>
                <p>Spa, shop, workout, and find your home — all in one place</p>
            </div>
            <div class="feature-item">
                <div class="feature-num">02</div>
                <h4>Quality</h4>
                <p>Premium services and products you can trust</p>
            </div>
            <div class="feature-item">
                <div class="feature-num">03</div>
                <h4>Community</h4>
                <p>Your neighborhood lifestyle hub</p>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section class="cta-section">
    <div class="container">
        <h2>Ready to Experience <span class="accent">Ellison</span>?</h2>
        <p>Visit us today or get in touch for more information</p>
        <a href="contact.php" class="btn btn-primary btn-lg">Contact Us</a>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
