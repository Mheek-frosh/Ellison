<?php 
$page_title = "Gym";
$page_description = "State-of-the-art gym, fitness classes and personal training at Ellison";
require_once 'includes/header.php'; 
?>

<section class="page-hero">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.5) 100%), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920')"></div>
    <div class="container">
        <h1>Gym & <span class="accent">Fitness</span></h1>
        <p>Train harder. Live stronger.</p>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="content-grid">
            <div class="content-main">
                <h2>Facilities & Services</h2>
                <div class="service-list">
                    <div class="service-item">
                        <h3>Cardio Zone</h3>
                        <p>Treadmills, ellipticals, bikes and rowing machines for your cardio workout.</p>
                    </div>
                    <div class="service-item">
                        <h3>Strength Training</h3>
                        <p>Free weights, machines and functional equipment for muscle building.</p>
                    </div>
                    <div class="service-item">
                        <h3>Group Classes</h3>
                        <p>Yoga, HIIT, spinning, Zumba and more. Check our class schedule.</p>
                    </div>
                    <div class="service-item">
                        <h3>Personal Training</h3>
                        <p>One-on-one sessions with certified trainers for customized programs.</p>
                    </div>
                </div>
                <a href="contact.php" class="btn btn-primary">Get Membership</a>
            </div>
            <aside class="content-sidebar">
                <div class="sidebar-box">
                    <h3>Gym Hours</h3>
                    <p>Mon - Fri: 5:30 AM - 10:00 PM</p>
                    <p>Sat - Sun: 7:00 AM - 8:00 PM</p>
                </div>
                <div class="sidebar-box cta-box">
                    <h3>New Member Deal</h3>
                    <p>First month 50% off. No sign-up fee.</p>
                    <a href="contact.php" class="btn btn-outline">Join Now</a>
                </div>
            </aside>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
