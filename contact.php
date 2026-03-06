<?php 
$page_title = "Contact Us";
$page_description = "Get in touch with Ellison - Beauty Spa, Mini Mart, Gym & Real Estate";
require_once 'includes/header.php'; 
?>

<section class="page-hero page-hero-small">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920')"></div>
    <div class="container">
        <h1>Contact <span class="accent">Us</span></h1>
        <p>We'd love to hear from you</p>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="contact-grid">
            <div class="contact-form-wrapper">
                <h2>Send a Message</h2>
                <form class="contact-form" action="process-contact.php" method="POST">
                    <div class="form-group">
                        <label for="name">Your Name *</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email *</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" name="phone">
                    </div>
                    <div class="form-group">
                        <label for="service">Service Interested In</label>
                        <select id="service" name="service">
                            <option value="">Select...</option>
                            <option value="beauty-spa">Beauty Spa</option>
                            <option value="mini-mart">Mini Mart</option>
                            <option value="gym">Gym</option>
                            <option value="real-estate">Real Estate</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="message">Message *</label>
                        <textarea id="message" name="message" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </form>
            </div>
            <div class="contact-info">
                <div class="contact-block">
                    <h3>Visit Us</h3>
                    <p><?php echo $site_address; ?></p>
                </div>
                <div class="contact-block">
                    <h3>Call Us</h3>
                    <p><a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $site_phone); ?>"><?php echo $site_phone; ?></a></p>
                </div>
                <div class="contact-block">
                    <h3>Email Us</h3>
                    <p><a href="mailto:<?php echo $site_email; ?>"><?php echo $site_email; ?></a></p>
                </div>
                <div class="contact-block">
                    <h3>Hours</h3>
                    <p>Mon - Fri: 8:00 AM - 8:00 PM</p>
                    <p>Sat - Sun: 9:00 AM - 6:00 PM</p>
                </div>
            </div>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
