/* =====================================
   MARVEL UNIVERSE HIGH SCHOOL
   JAVASCRIPT
===================================== */

// TEACHERS DATA

const teachers = [

  {
    name: "Tony Stark",
    alias: "Iron Man",
    subject: "Physics & Robotics",
    category: "science",
    room: "Arc Lab 01",
    image: "iron-man.jpg",
    bio: "Genius inventor teaching Quantum Physics, Electromagnetism, and hands-on Robotics engineering using live Stark holographic simulations."
  },

  {
    name: "Stephen Strange",
    alias: "Doctor Strange",
    subject: "Higher Mathematics",
    category: "mystic",
    room: "Sanctum Room",
    image: "doctor-strange.jpg",
    bio: "Master of Calculus, Multiverse Geometry, and Temporal Logic. Students learn to visualize equations in 4D space."
  },

  {
    name: "Bruce Banner",
    alias: "Hulk",
    subject: "Chemistry & Biology",
    category: "science",
    room: "Gamma Lab",
    image: "bruce-banner.jpg",
    bio: "Seven-Ph.D. scientist leading Organic Chemistry, Nuclear Physics, and Molecular Biology. Reminder: keep lab conditions calm."
  },

  {
    name: "Shuri",
    alias: "Black Panther Tech",
    subject: "ICT & Artificial Intelligence",
    category: "science",
    room: "Wakanda Tech Lab",
    image: "shuri.jpg",
    bio: "Head of the Computer Science division teaching Python, Java, AI systems, Cybersecurity, and next-gen Web Architecture."
  },

  {
    name: "Steve Rogers",
    alias: "Captain America",
    subject: "World History & PE",
    category: "humanities",
    room: "Shield Arena",
    image: "captain-america.jpg",
    bio: "Teaches Modern History, Civic Leadership, Ethics, and Physical Education with a focus on teamwork and resilience."
  },

  {
    name: "Thor Odinson",
    alias: "God of Thunder",
    subject: "Astronomy & Geography",
    category: "mystic",
    room: "Bifrost Hall",
    image: "thor.jpg",
    bio: "Guides students across the Nine Realms, astrophysics, planetary weather systems, and cosmic geography."
  },

  {
    name: "Peter Parker",
    alias: "Spider-Man",
    subject: "Junior Science & Photography",
    category: "science",
    room: "Queens Lab",
    image: "spider-man.jpg",
    bio: "Enthusiastic mentor covering Applied Physics, Lab Experiments, and Digital Photography for junior batches."
  },

  {
    name: "Wanda Maximoff",
    alias: "Scarlet Witch",
    subject: "Psychology & Fine Arts",
    category: "humanities",
    room: "Chaos Studio",
    image: "scarlet-witch.jpg",
    bio: "Explores human cognition, emotional intelligence, creative storytelling, and visual design."
  }

];


// HTML ELEMENTS

const facultyGrid =
  document.getElementById("facultyGrid");

const filterBtns =
  document.querySelectorAll(".filter-btn");

const profileModal =
  document.getElementById("profileModal");

const profileContent =
  document.getElementById("profileContent");

const closeProfileModal =
  document.getElementById("closeProfileModal");


// IMAGE FALLBACK SYSTEM

function showImageFallback(img, label) {

  img.onerror = null;

  const initials = label
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400">

      <rect width="400" height="400"
        fill="#101830"/>

      <polygon
        points="200,24 360,112 360,288 200,376 40,288 40,112"
        fill="none"
        stroke="#f5c518"
        stroke-width="9"/>

      <text
        x="200"
        y="225"
        text-anchor="middle"
        font-family="Arial"
        font-size="100"
        font-weight="bold"
        fill="#ffffff">
        ${initials}
      </text>

    </svg>
  `;

  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg);

}


// IMAGE LOADER

function setImage(img, file, label) {

  img.src = file;
  img.alt = label;

  img.onerror = function () {
    showImageFallback(img, label);
  };

}


// RENDER TEACHERS

function renderTeachers(filter = "all") {

  facultyGrid.replaceChildren();

  const visibleTeachers =
    filter === "all"
      ? teachers
      : teachers.filter(
          teacher => teacher.category === filter
        );

  visibleTeachers.forEach(teacher => {

    const card = document.createElement("article");

    card.className = "teacher-card";

    card.tabIndex = 0;

    card.setAttribute("role", "button");

    card.setAttribute(
      "aria-label",
      `View ${teacher.name}'s profile`
    );


    // TEACHER IMAGE

    const img = document.createElement("img");

    img.className = "teacher-img";

    setImage(img, teacher.image, teacher.name);


    // TEACHER BODY

    const body = document.createElement("div");

    body.className = "teacher-body";


    const subject = document.createElement("div");

    subject.className = "teacher-subject";

    subject.textContent = teacher.subject;


    const name = document.createElement("h3");

    name.className = "teacher-name";

    name.textContent = teacher.name;


    const alias = document.createElement("div");

    alias.className = "teacher-alias";

    alias.textContent =
      `${teacher.alias} • ${teacher.room}`;


    const footer = document.createElement("div");

    footer.className = "teacher-footer";

    footer.innerHTML = `
      <span>View Profile</span>
      <span aria-hidden="true">→</span>
    `;


    body.append(
      subject,
      name,
      alias,
      footer
    );

    card.append(img, body);


    // OPEN PROFILE

    card.addEventListener("click", () => {

      openProfile(teacher);

    });


    // KEYBOARD SUPPORT

    card.addEventListener("keydown", event => {

      if (
        event.key === "Enter" ||
        event.key === " "
      ) {

        event.preventDefault();

        openProfile(teacher);

      }

    });


    facultyGrid.append(card);

  });

}


// OPEN TEACHER PROFILE

function openProfile(teacher) {

  profileContent.replaceChildren();

  const wrap = document.createElement("div");

  wrap.style.textAlign = "center";


  const img = document.createElement("img");

  img.style.cssText = `
    width:150px;
    height:150px;
    border-radius:50%;
    object-fit:cover;
    border:3px solid #f5c518;
    margin:0 auto 14px;
  `;

  setImage(img, teacher.image, teacher.name);


  const subject = document.createElement("div");

  subject.className = "teacher-subject";

  subject.textContent = teacher.subject;


  const name = document.createElement("h3");

  name.className = "ht-name";

  name.textContent = teacher.name;


  const alias = document.createElement("p");

  alias.className = "ht-title";

  alias.textContent =
    `${teacher.alias} • ${teacher.room}`;


  const bio = document.createElement("p");

  bio.className = "section-desc";

  bio.textContent = teacher.bio;


  wrap.append(
    img,
    subject,
    name,
    alias,
    bio
  );


  profileContent.append(wrap);

  profileModal.classList.add("open");

  profileModal.setAttribute(
    "aria-hidden",
    "false"
  );

}


// CLOSE TEACHER PROFILE

function closeProfile() {

  profileModal.classList.remove("open");

  profileModal.setAttribute(
    "aria-hidden",
    "true"
  );

}


closeProfileModal.addEventListener(
  "click",
  closeProfile
);


profileModal.addEventListener(
  "click",
  event => {

    if (event.target === profileModal) {

      closeProfile();

    }

  }
);


// TEACHER FILTER BUTTONS

filterBtns.forEach(button => {

  button.addEventListener("click", () => {

    filterBtns.forEach(btn => {

      btn.classList.remove("active");

    });

    button.classList.add("active");

    renderTeachers(
      button.dataset.filter || "all"
    );

  });

});


// =====================================
// LOGIN SYSTEM
// =====================================

const loginModal =
  document.getElementById("loginModal");

const closeModal =
  document.getElementById("closeModal");

const roleTabs =
  document.querySelectorAll(".role-tab");

const modalTitle =
  document.getElementById("modalTitle");

const modalSubtitle =
  document.getElementById("modalSubtitle");

const userIdLabel =
  document.getElementById("userIdLabel");

const userIdInput =
  document.getElementById("userId");

const passwordInput =
  document.getElementById("password");

const submitBtn =
  document.getElementById("submitBtn");

const loginStatus =
  document.getElementById("loginStatus");

const demoFillBtn =
  document.getElementById("demoFillBtn");

const loginForm =
  document.getElementById("loginForm");


let currentRole = "student";


// CHANGE LOGIN ROLE

function setRole(role) {

  currentRole = role;

  roleTabs.forEach(tab => {

    tab.classList.toggle(
      "active",
      tab.dataset.tab === role
    );

  });

  loginStatus.textContent = "";


  if (role === "student") {

    modalTitle.textContent =
      "Student Portal Login";

    modalSubtitle.textContent =
      "Access your classes, assignments, and grades.";

    userIdLabel.textContent =
      "Student ID / Email";

    userIdInput.placeholder =
      "e.g. peter.parker@muhs.edu";

    submitBtn.textContent =
      "Sign In to Student Portal";

  } else {

    modalTitle.textContent =
      "Teacher Portal Login";

    modalSubtitle.textContent =
      "Manage rosters, syllabus, and Cerebro reports.";

    userIdLabel.textContent =
      "Faculty ID / Email";

    userIdInput.placeholder =
      "e.g. tony.stark@muhs.edu";

    submitBtn.textContent =
      "Sign In to Teacher Portal";

  }

}


// OPEN LOGIN

function openLogin(role) {

  setRole(role);

  loginModal.classList.add("open");

  loginModal.setAttribute(
    "aria-hidden",
    "false"
  );

  userIdInput.focus();

}


// CLOSE LOGIN

function closeLogin() {

  loginModal.classList.remove("open");

  loginModal.setAttribute(
    "aria-hidden",
    "true"
  );

}


// LOGIN BUTTONS

document.querySelectorAll(
  "[data-role], [data-open-login]"
).forEach(button => {

  button.addEventListener("click", () => {

    const role =
      button.dataset.role ||
      button.dataset.openLogin;

    openLogin(role);

  });

});


// LOGIN ROLE TABS

roleTabs.forEach(tab => {

  tab.addEventListener("click", () => {

    setRole(tab.dataset.tab);

  });

});


// CLOSE LOGIN BUTTON

closeModal.addEventListener(
  "click",
  closeLogin
);


loginModal.addEventListener(
  "click",
  event => {

    if (event.target === loginModal) {

      closeLogin();

    }

  }
);


// DEMO AUTO FILL

demoFillBtn.addEventListener(
  "click",
  event => {

    event.preventDefault();

    if (currentRole === "student") {

      userIdInput.value =
        "miles.morales@muhs.edu";

      passwordInput.value =
        "spidey616";

    } else {

      userIdInput.value =
        "prof.x@muhs.edu";

      passwordInput.value =
        "cerebro1963";

    }

  }
);


// LOGIN FORM SUBMIT

loginForm.addEventListener(
  "submit",
  event => {

    event.preventDefault();

    loginStatus.style.color = "#00ffae";

    const user =
      userIdInput.value.trim();

    if (currentRole === "student") {

      loginStatus.textContent =
        `Welcome back, ${user}! Loading Student Dashboard...`;

    } else {

      loginStatus.textContent =
        `Identity verified, ${user}! Entering Faculty Command Center...`;

    }

    window.setTimeout(() => {

      closeLogin();

      loginForm.reset();

      loginStatus.textContent = "";

    }, 1500);

  }
);


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.getElementById("navLinks");

const navbar =
  document.getElementById("navbar");


// OPEN / CLOSE MOBILE MENU

menuToggle.addEventListener(
  "click",
  () => {

    const isOpen =
      navLinks.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  }
);


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


// NAVBAR SCROLL EFFECT

window.addEventListener(
  "scroll",
  () => {

    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );

  }
);


// CLOSE ALL POPUPS WITH ESCAPE KEY

document.addEventListener(
  "keydown",
  event => {

    if (event.key === "Escape") {

      closeLogin();

      closeProfile();

      navLinks.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  }
);


// =====================================
// STATIC IMAGE FALLBACK
// =====================================

document.querySelectorAll("img").forEach(img => {

  if (!img.getAttribute("src")) return;

  img.addEventListener(
    "error",
    () => {

      showImageFallback(
        img,
        img.alt || "MUHS"
      );

    },
    { once: true }
  );

});


// INITIALIZE WEBSITE

renderTeachers();