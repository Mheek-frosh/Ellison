<?php 
$page_title = "Mini Mart";
$page_description = "Fresh groceries, daily essentials and convenience items at Ellison Mini Mart";
require_once 'includes/header.php'; 
?>

<section class="page-hero">
    <div class="page-hero-bg" style="background-image: linear-gradient(135deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.5) 100%), url('https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920')"></div>
    <div class="container">
        <h1>Mini <span class="accent">Mart</span></h1>
        <p>Fresh produce, daily essentials & everything you need</p>
    </div>
</section>

<section class="page-content">
    <div class="container">
        <div class="content-grid">
            <div class="content-main">
                <h2>What We Offer</h2>
                <div class="service-list">
                    <div class="service-item">
                        <h3>Fresh Produce</h3>
                        <p>Daily delivery of fresh fruits, vegetables and salad greens.</p>
                    </div>
                    <div class="service-item">
                        <h3>Dairy & Beverages</h3>
                        <p>Milk, yogurt, juices, soft drinks and energy drinks.</p>
                    </div>
                    <div class="service-item">
                        <h3>Groceries & Pantry</h3>
                        <p>Snacks, canned goods, pasta, rice and household staples.</p>
                    </div>
                    <div class="service-item">
                        <h3>Convenience Items</h3>
                        <p>Toiletries, basic pharmacy, magazines and more.</p>
                    </div>
                </div>
            </div>
            <aside class="content-sidebar">
                <div class="sidebar-box">
                    <h3>Store Hours</h3>
                    <p>Mon - Sun: 7:00 AM - 10:00 PM</p>
                </div>
                <div class="sidebar-box cta-box">
                    <h3>Promotion</h3>
                    <p>Members get 5% off every purchase. Ask in-store for details.</p>
                </div>
            </aside>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
