<?php 
$page_title = "Real Estate";
$page_description = "Buy, sell and rent premium properties with Ellison Real Estate";
require_once 'includes/header.php'; 
?>

<section class="page-hero">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.5) 100%), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')"></div>
    <div class="container">
        <h1>Real <span class="accent">Estate</span></h1>
        <p>Find your dream home. Sell with confidence.</p>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="content-grid">
            <div class="content-main">
                <h2>Our Services</h2>
                <div class="service-list">
                    <div class="service-item">
                        <h3>Buy</h3>
                        <p>Browse residential and commercial listings. We help you find the perfect property.</p>
                    </div>
                    <div class="service-item">
                        <h3>Sell</h3>
                        <p>Expert valuation, marketing and negotiation for the best sale price.</p>
                    </div>
                    <div class="service-item">
                        <h3>Rent</h3>
                        <p>Apartment and house rentals. Tenant and landlord representation.</p>
                    </div>
                    <div class="service-item">
                        <h3>Property Management</h3>
                        <p>Full-service management for landlords. Maintenance, leasing and more.</p>
                    </div>
                </div>
                <a href="contact.php" class="btn btn-primary">Inquire Now</a>
            </div>
            <aside class="content-sidebar">
                <div class="sidebar-box">
                    <h3>Office Hours</h3>
                    <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p>Sat: 10:00 AM - 4:00 PM</p>
                </div>
                <div class="sidebar-box cta-box">
                    <h3>Free Consultation</h3>
                    <p>Get a no-obligation property valuation today.</p>
                    <a href="contact.php" class="btn btn-outline">Book Now</a>
                </div>
            </aside>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
