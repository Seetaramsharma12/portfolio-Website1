// ==================== NAVIGATION ====================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.getElementById("navbar");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(15, 23, 42, 0.98)";
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
  } else {
    navbar.style.background = "rgba(15, 23, 42, 0.95)";
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }
});

// ==================== SMOOTH SCROLLING ====================
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ==================== ACTIVE NAVIGATION LINK ====================
const sections = document.querySelectorAll(".section, .hero");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ==================== PARTICLES ANIMATION ====================
const particlesContainer = document.getElementById("particles");

function createParticles() {
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = Math.random() * 3 + 1 + "px";
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(99, 102, 241, ${
      Math.random() * 0.5 + 0.2
    })`;
    particle.style.borderRadius = "50%";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.pointerEvents = "none";

    // Animation
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;

    particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;

    particlesContainer.appendChild(particle);
  }
}

// Add CSS animation for particles
const style = document.createElement("style");
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
        }
        25% {
            transform: translate(20px, -20px) scale(1.2);
            opacity: 0.6;
        }
        50% {
            transform: translate(-15px, 15px) scale(0.8);
            opacity: 0.4;
        }
        75% {
            transform: translate(15px, 10px) scale(1.1);
            opacity: 0.5;
        }
    }
`;
document.head.appendChild(style);

createParticles();

// ==================== PROJECTS FILTER ====================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    // Add active class to clicked button
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category.includes(filter)) {
        card.style.display = "block";
        card.style.animation = "fadeInUp 0.5s ease";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ==================== SCROLL REVEAL ANIMATION ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Elements to animate on scroll
const animatedElements = document.querySelectorAll(`
    .research-card,
    .project-card,
    .publication-item,
    .skill-category,
    .platform-card,
    .stat-card,
    .timeline-item
`);

animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ==================== SKILL BARS ANIMATION ====================
const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.style.width;
        entry.target.style.width = "0";
        setTimeout(() => {
          entry.target.style.width = width;
        }, 200);
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach((bar) => {
  skillObserver.observe(bar);
});

// ==================== TYPING EFFECT FOR HERO SUBTITLE ====================
const subtitle = document.querySelector(".hero-subtitle");
const originalText = subtitle.textContent;
subtitle.textContent = "";

let charIndex = 0;
function typeWriter() {
  if (charIndex < originalText.length) {
    subtitle.textContent += originalText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 100);
  }
}

// Start typing effect when page loads
window.addEventListener("load", () => {
  setTimeout(typeWriter, 500);
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  // Here you would typically send the data to a server
  // For now, we'll just show an alert
  alert("Thank you for your message! I will get back to you soon.");

  // Reset form
  contactForm.reset();
});

// ==================== DYNAMIC STATS COUNTER ====================
const stats = document.querySelectorAll(".stat-card h4");

const countUp = (element) => {
  const target = parseInt(element.textContent.replace("+", ""));
  const increment = target / 50;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + "+";
    }
  }, 40);
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

stats.forEach((stat) => {
  statsObserver.observe(stat);
});

// ==================== MOUSE TRAIL EFFECT ====================
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function createMouseTrail() {
  const trail = document.createElement("div");
  trail.style.position = "fixed";
  trail.style.width = "10px";
  trail.style.height = "10px";
  trail.style.borderRadius = "50%";
  trail.style.background = "rgba(99, 102, 241, 0.3)";
  trail.style.pointerEvents = "none";
  trail.style.left = mouseX + "px";
  trail.style.top = mouseY + "px";
  trail.style.zIndex = "9999";
  trail.style.transition = "all 0.3s ease";

  document.body.appendChild(trail);

  setTimeout(() => {
    trail.style.opacity = "0";
    trail.style.transform = "scale(2)";
  }, 50);

  setTimeout(() => {
    trail.remove();
  }, 300);
}

// Only create trail on desktop
if (window.innerWidth > 768) {
  setInterval(() => {
    if (Math.random() > 0.8) {
      createMouseTrail();
    }
  }, 100);
}

// ==================== DARK MODE TOGGLE (Optional Enhancement) ====================
// You can add a dark mode toggle button if needed
const createDarkModeToggle = () => {
  const toggle = document.createElement("button");
  toggle.innerHTML = '<i class="fas fa-moon"></i>';
  toggle.style.position = "fixed";
  toggle.style.bottom = "20px";
  toggle.style.right = "20px";
  toggle.style.width = "50px";
  toggle.style.height = "50px";
  toggle.style.borderRadius = "50%";
  toggle.style.background = "linear-gradient(135deg, #6366f1, #8b5cf6)";
  toggle.style.color = "white";
  toggle.style.border = "none";
  toggle.style.cursor = "pointer";
  toggle.style.boxShadow = "0 4px 15px rgba(99, 102, 241, 0.4)";
  toggle.style.zIndex = "10000";
  toggle.style.transition = "transform 0.3s ease";

  toggle.addEventListener("mouseenter", () => {
    toggle.style.transform = "scale(1.1)";
  });

  toggle.addEventListener("mouseleave", () => {
    toggle.style.transform = "scale(1)";
  });

  document.body.appendChild(toggle);

  // Note: Actual dark mode implementation would require CSS variable changes
};

// Uncomment to enable dark mode toggle
// createDarkModeToggle();

// ==================== SCROLL TO TOP BUTTON ====================
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.position = "fixed";
scrollTopBtn.style.bottom = "20px";
scrollTopBtn.style.right = "20px";
scrollTopBtn.style.width = "50px";
scrollTopBtn.style.height = "50px";
scrollTopBtn.style.borderRadius = "50%";
scrollTopBtn.style.background = "linear-gradient(135deg, #6366f1, #8b5cf6)";
scrollTopBtn.style.color = "white";
scrollTopBtn.style.border = "none";
scrollTopBtn.style.cursor = "pointer";
scrollTopBtn.style.boxShadow = "0 4px 15px rgba(99, 102, 241, 0.4)";
scrollTopBtn.style.zIndex = "10000";
scrollTopBtn.style.opacity = "0";
scrollTopBtn.style.transition = "opacity 0.3s ease, transform 0.3s ease";
scrollTopBtn.style.display = "none";

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = "block";
    setTimeout(() => {
      scrollTopBtn.style.opacity = "1";
    }, 10);
  } else {
    scrollTopBtn.style.opacity = "0";
    setTimeout(() => {
      scrollTopBtn.style.display = "none";
    }, 300);
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollTopBtn.addEventListener("mouseenter", () => {
  scrollTopBtn.style.transform = "scale(1.1)";
});

scrollTopBtn.addEventListener("mouseleave", () => {
  scrollTopBtn.style.transform = "scale(1)";
});

// ==================== LAZY LOADING IMAGES ====================
const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.style.opacity = "0";
      img.style.transition = "opacity 0.5s ease";

      img.onload = () => {
        img.style.opacity = "1";
      };

      imageObserver.unobserve(img);
    }
  });
});

images.forEach((img) => {
  imageObserver.observe(img);
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Use debounced scroll for non-critical animations
const debouncedScroll = debounce(() => {
  // Add any non-critical scroll animations here
}, 100);

window.addEventListener("scroll", debouncedScroll);

// ==================== CONSOLE GREETING ====================
console.log(
  "%c👋 Welcome to Seetaram Sharma's Portfolio!",
  "color: #6366f1; font-size: 24px; font-weight: bold;"
);
console.log(
  "%c🔐 AI & Cybersecurity Researcher",
  "color: #8b5cf6; font-size: 16px;"
);
console.log(
  "%c🧠 Machine Learning Specialist",
  "color: #ec4899; font-size: 16px;"
);
console.log(
  "%c📧 Contact: seetaramsharma126@gmail.com",
  "color: #94a3b8; font-size: 14px;"
);

// ==================== PREVENT RIGHT CLICK (Optional) ====================
// Uncomment if you want to prevent right-click on images
/*
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
        alert('Image download is disabled!');
    }
});
*/

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// ==================== EASTER EGG ====================
let clickCount = 0;
const logo = document.querySelector(".logo-icon");

logo.addEventListener("click", () => {
  clickCount++;

  if (clickCount === 5) {
    alert("🎉 You found the easter egg! Keep learning and coding! 🚀");
    clickCount = 0;
  }
});
