/* ==========================================
   GOOGLE SHEET WEB APP URL
========================================== */

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzq52mrHO4XUBM4mKakSUfbEh1QJuH-ES3QYI3jv3FmcoqG3oMQrdyb9wHE8uwfAbYUtA/exec";


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("show");
    });
}


/* ==========================================
   FAQ
========================================== */

document.querySelectorAll(".faq-item").forEach(item => {

    const question = item.querySelector(".faq-question");

    if (question) {

        question.addEventListener("click", () => {

            document.querySelectorAll(".faq-item").forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove("active");

                }

            });

            item.classList.toggle("active");

        });

    }

});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* ==========================================
   GOOGLE SHEET FORM SUBMIT
========================================== */

const form = document.getElementById("enrollForm");

if (form) {

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const data = {

            name: document.getElementById("name").value.trim(),

            mobile: document.getElementById("mobile").value.trim(),

            email: document.getElementById("email").value.trim(),

            class: document.getElementById("class").value,

            course: document.getElementById("course").value,

            mode: document.getElementById("mode").value,

            address: document.getElementById("address").value.trim(),

            message: document.getElementById("message").value.trim()

        };


        if (data.name.length < 3) {

            alert("Please enter your full name.");

            return;

        }


        if (!/^01\d{9}$/.test(data.mobile)) {

            alert("Please enter a valid mobile number.");

            return;

        }

        try {

            const response = await fetch(SCRIPT_URL, {

                method: "POST",

                body: JSON.stringify(data)

            });

            if (response.ok) {

                alert("Enrollment Successful!");

                form.reset();

            } else {

                alert("Submission Failed!");

            }

        }

        catch (error) {

            console.error(error);

            alert("Network Error!");

        }

    });

}


/* ==========================================
   HEADER SHADOW
========================================== */

const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 20) {

            header.style.boxShadow = "0 8px 20px rgba(0,0,0,.12)";

        } else {

            header.style.boxShadow = "none";

        }

    });

}


/* ==========================================
   SCROLL TO TOP
========================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "scroll-top";

document.body.appendChild(topBtn);

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


/* ==========================================
   DARK MODE
========================================== */

const toggle = document.getElementById("themeToggle");

if (toggle) {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

        toggle.checked = true;

    }

    toggle.addEventListener("change", () => {

        if (toggle.checked) {

            document.body.classList.add("dark");

            localStorage.setItem("theme", "dark");

        } else {

            document.body.classList.remove("dark");

            localStorage.setItem("theme", "light");

        }

    });

}


/* ==========================================
   CURRENT YEAR
========================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}