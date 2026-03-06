<?php 
$page_title = "Beauty Spa";
$page_description = "Premium spa treatments, facials, massages and wellness at Ellison Beauty Spa";
require_once 'includes/header.php'; 
?>

<section class="page-hero">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.5) 100%), url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920')"></div>
    <div class="container">
        <h1>Beauty <span class="accent">Spa</span></h1>
        <p>Indulge in luxury treatments that rejuvenate body and soul</p>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="content-grid">
            <div class="content-main">
                <h2>Our Treatments</h2>
                <div class="service-list">
                    <div class="service-item">
                        <h3>Facial Treatments</h3>
                        <p>Custom facials, deep cleansing, anti-aging & hydrating treatments using premium products.</p>
                    </div>
                    <div class="service-item">
                        <h3>Body Massage</h3>
                        <p>Swedish, deep tissue, hot stone & aromatherapy massages for total relaxation.</p>
                    </div>
                    <div class="service-item">
                        <h3>Body Wraps & Scrubs</h3>
                        <p>Detoxifying wraps, exfoliating scrubs & body polishing for smooth, glowing skin.</p>
                    </div>
                    <div class="service-item">
                        <h3>Manicure & Pedicure</h3>
                        <p>Classic and gel manicures, spa pedicures with premium nail care.</p>
                    </div>
                </div>
                <a href="contact.php" class="btn btn-primary">Book Appointment</a>
            </div>
            <aside class="content-sidebar">
                <div class="sidebar-box">
                    <h3>Opening Hours</h3>
                    <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                    <p>Sat: 10:00 AM - 6:00 PM</p>
                    <p>Sun: 11:00 AM - 5:00 PM</p>
                </div>
                <div class="sidebar-box cta-box">
                    <h3>First Visit?</h3>
                    <p>Get 15% off your first treatment</p>
                    <a href="contact.php" class="btn btn-outline">Claim Offer</a>
                </div>
            </aside>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
