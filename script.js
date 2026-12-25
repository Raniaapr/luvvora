document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // FOOTER YEAR
    // =====================================
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // SCROLL REVEAL
    // =====================================
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(function(element, index) {
            element.style.transitionDelay = (index % 4) * 100 + "ms";
            observer.observe(element);
        });

    } else {
        revealElements.forEach(function(element) {
            element.classList.add("active");
        });
    }


    // =====================================
    // FLOATING STARS
    // =====================================
    const hero = document.querySelector(".hero");

    if (hero) {
        for (let i = 0; i < 18; i++) {
            const star = document.createElement("span");

            star.classList.add("floating-star");
            star.textContent = i % 2 === 0 ? "✧" : "✦";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDelay = Math.random() * 5 + "s";
            star.style.animationDuration = (3 + Math.random() * 4) + "s";

            hero.appendChild(star);
        }
    }


    // =====================================
    // SMOOTH NAVIGATION
    // =====================================
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener("click", function(event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // =====================================
    // CASTLE GATE ANIMATION
    // =====================================
    const castleGate = document.getElementById("openCastleGate");

    if (castleGate) {
        castleGate.addEventListener("click", function() {

            if (castleGate.classList.contains("opened")) return;

            castleGate.classList.add("opened");

            castleGate.setAttribute(
                "aria-label",
                "Gerbang istana telah terbuka"
            );

            const instruction = document.getElementById("gateInstruction");

            if (instruction) {
                instruction.textContent = "WELCOME TO LUVVORA ✧";
            }

            setTimeout(function() {
                castleGate.style.opacity = "0";
                castleGate.style.transition = "opacity 1s ease";
            }, 1600);
        });
    }


    // =====================================
    // LUVVORA CATALOG DATA
    // =====================================
    const catalogData = {

        // ---------------------------------
        // WEDDING INVITATIONS
        // ---------------------------------
        "wedding": {
            title: "Wedding Invitations",
            description: "A beautiful beginning deserves a magical invitation.",

            designs: [
                { name: "Cinderella Royal", description: "Undangan pernikahan bernuansa kerajaan dongeng yang elegan.", decoration: "A Royal Wedding", color: "linear-gradient(135deg, #bda4cf, #756080)", preview: "preview.html" },
                { name: "Adat Minangkabau", description: "Nuansa marun dan emas dengan sentuhan tradisi Minang.", decoration: "A Royal Minang Wedding", color: "linear-gradient(135deg, #a43f51, #d5a45c)", preview: "wedding-minang-preview.html" },
                { name: "Adat Jawa", description: "Elegan dan klasik dengan inspirasi budaya Jawa.", decoration: "A Javanese Wedding", color: "linear-gradient(135deg, #9a7b54, #d8c69b)", preview: "wedding-jawa-preview.html" },
                { name: "Adat Sunda", description: "Lembut, natural, dan anggun dengan nuansa Pasundan.", decoration: "A Sundanese Wedding", color: "linear-gradient(135deg, #78977f, #d7e5d5)", preview: "wedding-sunda-preview.html" }
            ]
        },


        // ---------------------------------
        // BIRTHDAY INVITATIONS
        // ---------------------------------
        "birthday": {
            title: "Birthday Invitations",
            description: "Make every birthday celebration feel extra magical.",

            designs: [
                { name: "Cute Fairytale", description: "Undangan ulang tahun dengan suasana pastel yang manis dan karakter hutan yang menggemaskan.", decoration: "A Magical Birthday", color: "linear-gradient(135deg, #f4cbdc, #c58eaf)", preview: "birthday-preview.html" },
                { name: "Sweet Seventeen", description: "Pesta 17 tahun dengan bunga, balon, dan kue bernuansa pastel.", decoration: "Finally Seventeen", color: "linear-gradient(135deg, #e9a9c7, #a88bb9)", preview: "sweet-seventeen-preview.html" },
                { name: "Corporate Birthday", description: "Undangan ulang tahun perusahaan yang formal dan profesional.", decoration: "Corporate Celebration", color: "linear-gradient(135deg, #203b60, #7290b3)", preview: "corporate-birthday-preview.html" },
                { name: "Wedding Anniversary Party", description: "Undangan pesta perayaan anniversary pernikahan.", decoration: "Still Us, Always", color: "linear-gradient(135deg, #d8a4ae, #815d70)", preview: "anniversary-party-preview.html" }
            ]
        },


        // ---------------------------------
        // GRADUATION INVITATIONS
        // ---------------------------------
        "graduation": {
            title: "Graduation Invitations",
            description: "Celebrate every little step toward a big dream.",

            designs: [
                {
                    name: "Dreamy Celebration",
                    description: "Undangan kelulusan formal dengan dekorasi bunga yang elegan.",
                    decoration: "The Next Chapter",
                    color: "linear-gradient(135deg, #c5b7df, #8876b1)",
                    preview: "graduation-preview.html"
                }
            ]
        },


        // ---------------------------------
        // BABY SHOWER INVITATIONS
        // ---------------------------------
        "baby-shower": {
            title: "Baby Shower Invitations",
            description: "Welcome a little bundle of joy with love.",

            designs: [
                {
                    name: "Little Angel",
                    description: "Undangan baby shower bayi laki-laki bertema hewan safari yang lucu.",
                    decoration: "A Little Angel",
                    color: "linear-gradient(135deg, #c6e2e8, #91b9ca)",
                    preview: "baby-shower-preview.html"
                }
            ]
        },


        // =================================
        // DIGITAL GREETINGS
        // =================================

        // ---------------------------------
        // BIRTHDAY SURPRISE
        // ---------------------------------
        "birthday-greeting": {
            title: "Birthday Surprises",
            description: "Send a birthday surprise that feels unforgettable.",

            designs: [
                { name: "Birthday Surprise", description: "Ucapan ulang tahun interaktif dengan kejutan spesial.", decoration: "Happy Birthday!", color: "linear-gradient(135deg, #f5c6d8, #d88eaf)", preview: "birthday-greeting-preview.html" },
                { name: "From My Love", description: "Ucapan dari pasangan dengan animasi hati dan galeri kenangan.", decoration: "Happy Birthday, My Love", color: "linear-gradient(135deg, #e7a4bd, #9b6b91)", preview: "birthday-from-partner-preview.html" }
            ]
        },


        // ---------------------------------
        // ANNIVERSARY
        // ---------------------------------
        "anniversary": {
            title: "Anniversary Greetings",
            description: "Celebrate a love story filled with beautiful memories.",

            designs: [
                { name: "Our Little Story", description: "Ucapan anniversary romantis untuk cerita yang istimewa.", decoration: "Our Little Story", color: "linear-gradient(135deg, #e7b8c4, #b77c94)", preview: "anniversary-preview.html" },
                { name: "Anniversary Party", description: "Undangan perayaan anniversary pernikahan bersama keluarga dan sahabat.", decoration: "Still Us, Always", color: "linear-gradient(135deg, #d8a4ae, #815d70)", preview: "anniversary-party-preview.html" }
            ]
        },


        // ---------------------------------
        // LOVE LETTER
        // ---------------------------------
        "love-letter": {
            title: "Love Letters",
            description: "Some feelings deserve a beautiful little world of their own.",

            designs: [
                {
                    name: "A Letter for You",
                    description: "Surat cinta digital dengan amplop dan kejutan interaktif.",
                    decoration: "A Letter for You",
                    color: "linear-gradient(135deg, #f2d5d8, #c98d9b)",
                    preview: "love-letter-preview.html"
                }
            ]
        },


        // ---------------------------------
        // FRIENDSHIP
        // ---------------------------------
        "friendship": {
            title: "Friendship Memories",
            description: "A little surprise for someone who makes life brighter.",

            designs: [
                {
                    name: "Best Friend Memories",
                    description: "Ucapan persahabatan berisi kenangan dan pesan spesial.",
                    decoration: "Forever Friends",
                    color: "linear-gradient(135deg, #d9c9e9, #a48dbd)",
                    preview: "friendship-preview.html"
                }
            ]
        },


        // ---------------------------------
        // CONGRATULATIONS
        // ---------------------------------
        "congratulations": {
            title: "Congratulations",
            description: "Celebrate their achievements with a thoughtful surprise.",

            designs: [
                {
                    name: "You Did It!",
                    description: "Ucapan selamat untuk pencapaian dan momen membanggakan.",
                    decoration: "You Did It!",
                    color: "linear-gradient(135deg, #f2dfad, #c9a96e)",
                    preview: "congratulations-preview.html"
                },
                {
                    name: "Wedding Wishes",
                    description: "Ucapan selamat menikah dari sahabat atau keluarga dengan pesan personal.",
                    decoration: "To the Newlyweds",
                    color: "linear-gradient(135deg, #a99bcf, #e6c3d2)",
                    preview: "wedding-wishes-friend-preview.html"
                }
            ]
        },


        // ---------------------------------
        // GET WELL SOON
        // ---------------------------------
        "get-well-soon": {
            title: "Get Well Soon",
            description: "Send warmth, love, and a little sunshine.",

            designs: [
                {
                    name: "Sending You Sunshine",
                    description: "Ucapan penyemangat yang hangat dan penuh perhatian.",
                    decoration: "Sending Sunshine",
                    color: "linear-gradient(135deg, #f6e2a9, #d6bd77)",
                    preview: "get-well-soon-preview.html"
                }
            ]
        }

    };


    // =====================================
    // DISPLAY SELECTED CATEGORY
    // =====================================
    const catalogGrid = document.getElementById("catalogGrid");

    if (catalogGrid) {

        const params = new URLSearchParams(window.location.search);
        const category = params.get("category");

        const selectedCategory = catalogData[category];

        const title = document.getElementById("catalogTitle");
        const description = document.getElementById("catalogDescription");


        // ---------------------------------
        // CATEGORY FOUND
        // ---------------------------------
        if (selectedCategory) {

            if (title) {
                title.textContent = selectedCategory.title;
            }

            if (description) {
                description.textContent = selectedCategory.description;
            }

            catalogGrid.innerHTML = selectedCategory.designs.map(function(design) {

                return `
                    <article class="catalog-card">

                        <div class="catalog-card-image"
                             style="background: ${design.color}">
                            <span>${design.decoration}</span>
                        </div>

                        <div class="catalog-card-info">

                            <h3>${design.name}</h3>

                            <p>${design.description}</p>

                            <a href="${design.preview}"
                               class="catalog-order-button">
                                ✧ Lihat Preview
                            </a>

                        </div>

                    </article>
                `;

            }).join("");


        } else {

            // ---------------------------------
            // CATEGORY NOT FOUND
            // ---------------------------------
            if (title) {
                title.textContent = "Our Magical Collection";
            }

            if (description) {
                description.textContent =
                    "Silakan pilih kategori desain dari halaman utama LUVVORA.";
            }

            catalogGrid.innerHTML = `
                <div class="catalog-empty">

                    <h3>✧ Your Magical Journey Starts Here ✧</h3>

                    <p>
                        Kunjungi halaman utama untuk menemukan koleksi kami.
                    </p>

                    <a href="index.html" class="catalog-order-button">
                        Back to Home
                    </a>

                </div>
            `;

        }
    }

});
