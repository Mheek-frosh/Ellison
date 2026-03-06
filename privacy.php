<?php 
$page_title = "Privacy Policy";
$page_description = "Privacy Policy for Ellison";
require_once 'includes/header.php'; 
?>

<section class="page-hero page-hero-small">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920')"></div>
    <div class="container">
        <h1>Privacy <span class="accent">Policy</span></h1>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="about-content">
            <p><em>Last updated: <?php echo date('F j, Y'); ?></em></p>
            <h2>Information We Collect</h2>
            <p>We collect information you provide when you contact us, book appointments, or use our services. This may include your name, email, phone number, and other details relevant to your inquiry.</p>
            <h2>How We Use Your Information</h2>
            <p>We use your information to respond to your requests, provide our services, and improve your experience. We do not sell your personal information to third parties.</p>
            <h2>Contact</h2>
            <p>For questions about this Privacy Policy, please contact us at <?php echo $site_email; ?>.</p>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
