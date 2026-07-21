/* ======================================
   PORA Academy - script.js
====================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       Mobile Menu
    =========================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {

            navbar.classList.toggle("show");

            menuBtn.innerHTML = navbar.classList.contains("show")
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

    }

    /* ===========================
       Smooth Scroll
    =========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

            if (navbar) {

                navbar.classList.remove("show");

                if (menuBtn) {

                    menuBtn.innerHTML =
                        '<i class="fa-solid fa-bars"></i>';

                }

            }

        });

    });

    /* ===========================
       Sticky Header
    =========================== */

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {

                header.classList.add("sticky");

            } else {

                header.classList.remove("sticky");

            }

        });

    }

    /* ===========================
       FAQ Accordion
    =========================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const title = item.querySelector("h3");
        const body = item.querySelector("p");

        if (!title || !body) return;

        body.style.display = "none";

        title.addEventListener("click", () => {

            const opened = body.style.display === "block";

            faqItems.forEach(faq => {

                const p = faq.querySelector("p");

                if (p) p.style.display = "none";

                faq.classList.remove("active");

            });

            if (!opened) {

                body.style.display = "block";

                item.classList.add("active");

            }

        });

    });

   /* ===========================
   Dynamic Playlist
=========================== */

    const videos = {

        5: [

            {
                title: "অধ্যায় ১",
                thumb: "images/thumb-1.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            },

            {
                title: "অধ্যায় ১",
                thumb: "images/thumb-2.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            }

        ],

        6: [

            {
                title: "অধ্যায় ১",
                thumb: "images/thumb-1.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            },
             {
                title: "অধ্যায় ১",
                thumb: "images/thumb-2.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            }


        ],

        7: [

            {
                title: "অধ্যায় ১",
                thumb: "images/thumb-1.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            },
             {
                title: "অধ্যায় ১",
                thumb: "images/thumb-2.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            }


        ],

        8: [

            {
                title: "অধ্যায় ১",
                thumb: "images/thumb-1.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            },
             {
                title: "অধ্যায় ১",
                thumb: "images/thumb-2.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            }


        ],

        9: [

            {
               title: "অধ্যায় ১",
                thumb: "images/thumb-1.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            },
             {
                title: "অধ্যায় ১",
                thumb: "images/thumb-2.png",
                link: "https://youtu.be/6DiSmmNtDwI"
            }


        ]

    };


    const playlistGrid = document.getElementById("playlistGrid");

    const buttons = document.querySelectorAll(".tab-btn");

    function loadPlaylist(cls){

        playlistGrid.innerHTML = "";

        videos[cls].forEach(video=>{

            playlistGrid.innerHTML += `

            <div class="video-card">

                <img src="${video.thumb}" alt="${video.title}">

                <h4>${video.title}</h4>

                <a href="${video.link}" target="_blank">

                    ভিডিও দেখুন

                </a>

            </div>

            `;

        });

    }


    buttons.forEach(btn=>{

        btn.addEventListener("click",()=>{

            buttons.forEach(b=>b.classList.remove("active"));

            btn.classList.add("active");

            loadPlaylist(btn.dataset.class);

        });

    });


    loadPlaylist(5);

    /* ===========================
       Active Navigation
    =========================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;
            const height = section.offsetHeight;

            if (
                window.scrollY >= top &&
                window.scrollY < top + height
            ) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    /* ===========================
       Scroll Animation
    =========================== */

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fade-up");

            }

        });

    }, {

        threshold: 0.2

    });

    document.querySelectorAll(

        ".course-card,.video-card,.testimonial-card,.faq-item"

    ).forEach(el => {

        observer.observe(el);

    });

    /* ===========================
       Counter Animation
    =========================== */

    const counters = document.querySelectorAll(".hero-stats h3");

    counters.forEach(counter => {

        const number = parseInt(counter.textContent);

        if (isNaN(number)) return;

        let count = 0;

        const update = () => {

            count++;

            counter.textContent = count + "+";

            if (count < number) {

                requestAnimationFrame(update);

            }

        };

        update();

    });

});

/* ===========================
   Back To Top
=========================== */

const topBtn = document.createElement("button");

topBtn.className = "back-top";

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

/*==================================
        DARK MODE
==================================*/

const toggle = document.getElementById("themeToggle");

if(toggle){

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark");

        toggle.checked=true;

    }

    toggle.addEventListener("change",()=>{

        if(toggle.checked){

            document.body.classList.add("dark");

            localStorage.setItem("theme","dark");

        }else{

            document.body.classList.remove("dark");

            localStorage.setItem("theme","light");

        }

    });

}