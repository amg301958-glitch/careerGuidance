// Mobile Navigation Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

/* =========================
   DARK / LIGHT MODE
========================= */
const themeBtn = document.getElementById("themeBtn");

function updateThemeButton() {
    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }
}

themeBtn?.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
    updateThemeButton();
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
updateThemeButton();

/* =========================
   BACKEND CONFIGURATION
========================= */
const BASE_URL = "http://127.0.0.1:5000/api/users"; // Ensure this matches your backend server address and port
/* =========================
 REGISTRATION HANDLERS (BACKEND CONNECTED)
========================= */

// Registration Form Submission Listener
document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const regMessage = document.getElementById('regMessage');

    try {
        const response = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const data = await response.json();

        if (response.ok) {
            regMessage.style.color = "green";
            regMessage.innerText = data.message || "Registration Successful!";
            document.getElementById('registerForm').reset();
        } else {
            regMessage.style.color = "red";
            regMessage.innerText = data.error || "Registration Failed!";
        }
    } catch (error) {
        regMessage.style.color = "red";
        regMessage.innerText = "⚠️ Server connection failed!";
    }
});



/* =========================
   LEARN MORE 
========================= */
function showInfo(field) {
    const info = document.getElementById("fieldInfo");

    let image = "";
    let title = "";
    let message = "";

    if (field === "Pre-Medical") {
        image = "images/doctor.jpg";
        title = "Pre-Medical 🩺";
        message = "Pre-Medical students can explore careers such as Doctor, Dentist, Pharmacist, Nurse, Physiotherapist and other health sciences.";
    } 
    else if (field === "Pre-Engineering") {
        image = "images/engineer.jpg";
        title = "Pre-Engineering ⚙️";
        message = "Pre-Engineering can lead to careers in Civil Engineering, Mechanical Engineering, Electrical Engineering and other technical fields.";
    } 
    else if (field === "ICS") {
        image = "images/programmer.jpg";
        title = "ICS 💻";
        message = "ICS is a good option for students interested in Programming, Software Development, Computer Science, Web Development and IT.";
    } 
    else if (field === "I.Com") {
        image = "images/accountant.jpg";
        title = "I.Com 📊";
        message = "I.Com can lead to careers in Accounting, Banking, Business, Finance and other commerce-related fields.";
    } 
    else if (field === "FA") {
        image = "images/artist.jpg";
        title = "FA 🎨";
        message = "FA is suitable for students interested in Arts, Literature, History, Languages, Media and Humanities.";
    } 
    else if (field === "DAE") {
        image = "images/technician.jpg";
        title = "DAE 🔧";
        message = "DAE provides practical technical skills and can lead to careers in Electrical, Mechanical, Civil and other technical fields.";
    }

    info.innerHTML = `
        <img src="${image}" alt="${title}">
        <div>
            <h3>${title}</h3>
            <p>${message}</p>
        </div>
    `;

    info.classList.add("show");
    info.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* =========================
   CAREER QUIZ
========================= */
function answer(choice) {
    const result = document.getElementById("quizResult");
    let message = "";

    if (choice === "medical") message = "🩺 Your interests may align with Medical & Health Sciences. Explore Pre-Medical.";
    else if (choice === "engineering") message = "⚙️ Your interests may align with Engineering & Mathematics. Explore Pre-Engineering.";
    else if (choice === "computer") message = "💻 Your interests may align with Computer Science & IT. Explore ICS.";
    else if (choice === "business") message = "📊 Your interests may align with Business & Finance. Explore I.Com.";
    else if (choice === "arts") message = "🎨 Your interests may align with Arts & Humanities. Explore FA.";

    if (result) result.textContent = message;
}

/* =========================
   CLOSE MOBILE MENU
========================= */
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
    });
});
