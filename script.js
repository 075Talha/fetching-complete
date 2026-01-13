document.addEventListener('DOMContentLoaded', () => {

            // --- 1. JSON Data Source (Simulated) ---
            const productsData = [
                // Wall Tiles
                {
                    id: 1,
                    category: "wall-tiles",
                    title: "Bathroom Wall Tiles",
                    desc: "Water-resistant and stylish tiles perfect for bathroom walls.",
                    price: 25,
                    image: "./images/bathroom tiles.png"
                },
                {
                    id: 2,
                    category: "wall-tiles",
                    title: "Kitchen Wall Tiles",
                    desc: "Durable and easy-to-clean tiles designed for kitchen walls.",
                    price: 30,
                    image: "./images/kitchen tiles.png"
                },
                {
                    id: 3,
                    category: "wall-tiles",
                    title: "Outdoor Wall Tiles",
                    desc: "Weather-resistant tiles that enhance your exterior spaces.",
                    price: 35,
                    image: "./images/outdoor tiles.png"
                },
                {
                    id: 4,
                    category: "wall-tiles",
                    title: "Living Room Wall Tiles",
                    desc: "Elegant tiles that create a sophisticated ambiance in your living room.",
                    price: 40,
                    image: "./images/livingroom tiles.png"
                },

                // Floor Tiles
                {
                    id: 5,
                    category: "floor-tiles",
                    title: "Bathroom Floor Tiles",
                    desc: "Anti-slip and water-resistant tiles for safe bathroom floors.",
                    price: 28,
                    image: "./images/bathroom tiles.png"
                },
                {
                    id: 6,
                    category: "floor-tiles",
                    title: "Kitchen Floor Tiles",
                    desc: "Stain-resistant and durable tiles perfect for high-traffic kitchen areas.",
                    price: 32,
                    image: "./images/kitchen tiles.png"
                },
                {
                    id: 7,
                    category: "floor-tiles",
                    title: "Outdoor Floor Tiles",
                    desc: "Weather-resistant and sturdy tiles designed for outdoor spaces.",
                    price: 38,
                    image: "./images/outdoor tiles.png"
                },
                {
                    id: 8,
                    category: "floor-tiles",
                    title: "Living Room Floor Tiles",
                    desc: "Luxurious and comfortable tiles that elevate your living room decor.",
                    price: 45,
                    image: "./images/livingroom tiles.png"
                },

                // Special Tiles
                {
                    id: 9,
                    category: "special-tiles",
                    title: "Germ Free Tiles",
                    desc: "Anti-bacterial and anti-viral tiles for a healthier living space.",
                    price: 50,
                    image: "./images/product 1.png"
                },
                {
                    id: 10,
                    category: "special-tiles",
                    title: "TAC Tiles",
                    desc: "Non-fade, non-slip tactile tiles for visually challenged individuals.",
                    price: 55,
                    image: "./images/product 2.png"
                },
                {
                    id: 11,
                    category: "special-tiles",
                    title: "Anti Static Tiles",
                    desc: "Industrial tiling solution for areas sensitive to static electricity.",
                    price: 60,
                    image: "./images/product 3.png"
                },
                {
                    id: 12,
                    category: "special-tiles",
                    title: "Cool Roof Tiles",
                    desc: "Unique tiles that keep harsh sun rays off your building, saving energy.",
                    price: 48,
                    image: "./images/ceramic tiles.png"
                }
            ];

            // --- 2. Render Function ---
            function renderProducts() {
                // Clear existing content
                document.getElementById('wall-grid').innerHTML = '';
                document.getElementById('floor-grid').innerHTML = '';
                document.getElementById('special-grid').innerHTML = '';

                // Loop through JSON and create HTML
                productsData.forEach(product => {
                    const cardHTML = `
                        <div class="product-card">
                            <div class="product-img">
                                <img src="${product.image}" alt="${product.title}">
                            </div>
                            <div class="product-content">
                                <h3>${product.title}</h3>
                                <p>${product.desc}</p>
                                <div class="product-actions">
                                    <span class="product-price">$${product.price}/sq.ft</span>
                                    <div>
                                        <a href="#" class="btn" style="padding: 0.5rem 1rem; font-size: 0.8rem;">View Details</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;

                    // Inject into correct container
                    if (product.category === 'wall-tiles') {
                        document.getElementById('wall-grid').innerHTML += cardHTML;
                    } else if (product.category === 'floor-tiles') {
                        document.getElementById('floor-grid').innerHTML += cardHTML;
                    } else if (product.category === 'special-tiles') {
                        document.getElementById('special-grid').innerHTML += cardHTML;
                    }
                });
            }

            // Initialize Products
            renderProducts();


            // --- 3. Tab Switching Logic ---
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');

            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    tabBtns.forEach(b => b.classList.remove('active'));
                    // Add active class to clicked button
                    btn.classList.add('active');

                    // Hide all tab contents
                    tabContents.forEach(content => content.classList.remove('active'));

                    // Show specific tab content
                    const targetTab = btn.getAttribute('data-tab');
                    document.getElementById(targetTab).classList.add('active');
                });
            });


            // --- 4. Mobile Menu Logic ---
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');

            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');

                // Toggle icon
                const icon = menuToggle.querySelector('i');
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });

            // Handle mobile dropdown clicks
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', function () {
                    // Only for mobile view
                    if (window.innerWidth <= 768) {
                        this.classList.toggle('active-mobile');
                    }
                });
            });


            // --- 5. Calculator Logic ---
            const calcBtn = document.getElementById('calculate-btn');
            const calcResult = document.getElementById('calc-result');

            calcBtn.addEventListener('click', () => {
                const length = parseFloat(document.getElementById('room-length').value);
                const width = parseFloat(document.getElementById('room-width').value);
                const tileSizeInches = parseFloat(document.getElementById('tile-size').value); // This is actually square inches
                const wastagePercent = parseFloat(document.getElementById('wastage').value);

                if (!length || !width) {
                    alert('Please enter valid room dimensions.');
                    return;
                }

                // Room Area in sq.ft
                const roomAreaSqFt = length * width;

                // Convert tile size from sq.inches to sq.ft (1 sq.ft = 144 sq.inches)
                const tileSizeSqFt = tileSizeInches / 144;

                // Number of tiles required (base)
                const tilesBase = Math.ceil(roomAreaSqFt / tileSizeSqFt);

                // Wastage tiles
                const wastageTiles = Math.ceil(tilesBase * wastagePercent);

                // Total tiles
                const totalTiles = tilesBase + wastageTiles;

                // Display Result
                document.getElementById('room-area').textContent = roomAreaSqFt;
                document.getElementById('tiles-required').textContent = tilesBase;
                document.getElementById('extra-tiles').textContent = totalTiles;

                calcResult.classList.add('show');
            });


            // --- 6. Contact Form Handling ---
            const contactForm = document.getElementById('contactForm');
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // In a real app, send data to backend
                const btn = contactForm.querySelector('button');
                const originalText = btn.textContent;

                btn.textContent = "Sent!";
                btn.style.backgroundColor = "var(--success-color)";

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = "var(--secondary-color)";
                    contactForm.reset();
                }, 2000);
            });

            const newsletterForm = document.getElementById('newsletterForm');
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert("Thank you for subscribing to our newsletter!");
                newsletterForm.reset();
            });
        });