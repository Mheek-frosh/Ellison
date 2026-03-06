    </main>

    <footer class="main-footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="index.php" class="logo"><?php echo $site_name; ?></a>
                    <p><?php echo $site_tagline; ?></p>
                    <div class="footer-social">
                        <a href="#" aria-label="Facebook">FB</a>
                        <a href="#" aria-label="Instagram">IG</a>
                        <a href="#" aria-label="Twitter">TW</a>
                    </div>
                </div>
                <div class="footer-links">
                    <h4>Services</h4>
                    <ul>
                        <li><a href="beauty-spa.php">Beauty Spa</a></li>
                        <li><a href="mini-mart.php">Mini Mart</a></li>
                        <li><a href="gym.php">Gym</a></li>
                        <li><a href="real-estate.php">Real Estate</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="about.php">About Us</a></li>
                        <li><a href="contact.php">Contact</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="privacy.php">Privacy Policy</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Contact</h4>
                    <p><?php echo $site_address; ?></p>
                    <p><a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $site_phone); ?>"><?php echo $site_phone; ?></a></p>
                    <p><a href="mailto:<?php echo $site_email; ?>"><?php echo $site_email; ?></a></p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; <?php echo date('Y'); ?> <?php echo $site_name; ?>. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>
