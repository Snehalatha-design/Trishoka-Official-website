document.getElementById("header").innerHTML = `

<nav class="navbar navbar-expand-lg new-navbar fixed-top">
  <div class="container">

    <!-- LOGO -->
  <a class="navbar-brand" href="index.html" style="display: flex; align-items: center; gap: 8px; text-decoration: none; color:white; font-weight: 700;">
  <i class="bi bi-stack" style="font-size: 1.8rem;"></i>
  <span>Trishoka Digital<br>Services</span>
</a>

    <!-- TOGGLE BUTTON - shows ☰ first, then ✕ when clicked -->
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
      <span class="close-icon">✕</span>
    </button>

    <!-- MENU -->
    <div class="collapse navbar-collapse" id="navMenu">

      <ul class="navbar-nav nav-center mx-auto">
  <li class="nav-item">
          <a class="nav-link" href="index.html">Home</a>
        </li>

             <li class="nav-item">
          <a class="nav-link" href="services.html">Services</a>
        </li>
        <!-- FEATURES (MEGA MENU) -->
        <li class="nav-item dropdown position-static">
          <a class="nav-link custom-dropdown dropdown-toggle" href="#" role="button" id="featuresDropdown" aria-expanded="false">
            Features <i class="bi bi-chevron-down"></i>
          </a>

          <div class="dropdown-menu mega-dropdown" aria-labelledby="featuresDropdown">
            <div class="container">
              <div class="row">
                <div class="col-md-3">
                  <h6>Channels</h6>
                  <a href="https://www.instagram.com/" target="_blank"><i class="bi bi-instagram"></i> Instagram</a>

<a href="https://www.facebook.com/" target="_blank"><i class="bi bi-facebook"></i> Facebook</a>

<a href="https://www.linkedin.com/" target="_blank"><i class="bi bi-linkedin"></i> LinkedIn</a>

<a href="https://twitter.com/" target="_blank"><i class="bi bi-twitter-x"></i> Twitter</a>

<a href="https://www.pinterest.com/" target="_blank"><i class="bi bi-pinterest"></i> Pinterest</a>
                </div>
                <div class="col-md-3">
                  <h6>Solutions</h6>
                  <a href="blog.html">Blog</a>
                  <a href="about.html">About Us</a>
                  <a href="contact.html">Contact Us</a>
                  <a href="careers.html">Careers</a>
                </div>
                <div class="col-md-6">
                <a href="contact.html" target="_blank" class="dropdown-card-link">
                  <div class="dropdown-card active">
                    <h5>✨ Creators</h5>
                    <p>Grow your audience and build your brand</p>
                  </div>
                </a>
                <a href="blog.html" target="_blank" class="dropdown-card-link">
                  <div class="dropdown-card">
                    <h5>🚀 Business</h5>
                    <p>Manage your brand and scale your content</p>
                  </div>
                </a>
                </div>
              </div>
            </div>
          </div>
        </li>

    


        <li class="nav-item">
          <a class="nav-link" href="blog.html">Blog</a>
        </li>
      
        <li class="nav-item">
          <a class="nav-link" href="careeres.html">Careers</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="aboutus.html">About Us</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="roas.html">ROAS</a>
        </li>

      </ul>
      
      <!-- BUTTONS - visible on mobile inside collapse -->
      <div class="nav-buttons d-lg-none">
       
        <a href="contactus.html"><button class="signup-btn">Contact Us →</button></a>
      </div>
      
    </div>

    <!-- BUTTONS - desktop only -->
    <div class="nav-buttons d-none d-lg-flex">
  
      <a href="contactus.html"><button class="signup-btn">Contact Us →</button></a>
    </div>

  </div>
</nav>

`;

/* SCROLL EFFECT */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".new-navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  }
});

/* ================= DROPDOWN FUNCTIONALITY - SINGLE CLICK ONLY ================= */
document.addEventListener("DOMContentLoaded", function () {

  // Helper function to check if mobile
  function isMobile() {
    return window.innerWidth < 992;
  }

  // Get all dropdown toggles
  const allDropdownToggles = document.querySelectorAll('.new-navbar .dropdown-toggle');

  // Function to close all dropdowns
  function closeAllDropdowns() {
    document.querySelectorAll('.new-navbar .dropdown-menu.show').forEach(menu => {
      menu.classList.remove('show');
    });
    document.querySelectorAll('.new-navbar .dropdown-toggle').forEach(toggle => {
      toggle.setAttribute('aria-expanded', 'false');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.style.transform = 'rotate(0deg)';
      }
    });
  }

  // Function to open a specific dropdown
  function openDropdown(toggle, menu) {
    // Close all other dropdowns first
    document.querySelectorAll('.new-navbar .dropdown-menu.show').forEach(otherMenu => {
      if (otherMenu !== menu) {
        otherMenu.classList.remove('show');
      }
    });
    document.querySelectorAll('.new-navbar .dropdown-toggle').forEach(otherToggle => {
      if (otherToggle !== toggle) {
        otherToggle.setAttribute('aria-expanded', 'false');
        const icon = otherToggle.querySelector('i');
        if (icon) {
          icon.style.transform = 'rotate(0deg)';
        }
      }
    });

    // Open this dropdown
    menu.classList.add('show');
    toggle.setAttribute('aria-expanded', 'true');
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.style.transform = 'rotate(180deg)';
    }
  }

  // Function to close a specific dropdown
  function closeDropdown(toggle, menu) {
    menu.classList.remove('show');
    toggle.setAttribute('aria-expanded', 'false');
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.style.transform = 'rotate(0deg)';
    }
  }

  // Track if click is processing to prevent double events
  let isProcessing = false;

  // Handle dropdown toggle click for BOTH desktop and mobile (SINGLE CLICK ONLY - NO HOVER)
  allDropdownToggles.forEach(toggle => {
    // Remove any existing listeners to avoid conflicts
    const newToggle = toggle.cloneNode(true);
    toggle.parentNode.replaceChild(newToggle, toggle);

    newToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      // Prevent double processing
      if (isProcessing) return;
      isProcessing = true;

      const parentLi = this.closest('.dropdown');
      const dropdownMenu = parentLi.querySelector('.dropdown-menu');

      if (!dropdownMenu) {
        isProcessing = false;
        return;
      }

      // Check if this dropdown is currently open
      const isOpen = dropdownMenu.classList.contains('show');

      if (isOpen) {
        // Close this dropdown
        closeDropdown(this, dropdownMenu);
      } else {
        // Open this dropdown
        openDropdown(this, dropdownMenu);
      }

      // Reset processing flag after a short delay
      setTimeout(() => {
        isProcessing = false;
      }, 200);
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', function (e) {
    // Check if click is outside any dropdown
    if (!e.target.closest('.new-navbar .dropdown')) {
      closeAllDropdowns();
    }
  });

  // Handle dropdown card clicks
  const dropdownCards = document.querySelectorAll('.dropdown-card');
  dropdownCards.forEach(card => {
    card.addEventListener('click', function (e) {
      e.stopPropagation();
      console.log('Card clicked:', this.querySelector('h5')?.innerText);
      // Add navigation logic here if needed
    });
  });

  // Handle dropdown item clicks
  const dropdownItemsList = document.querySelectorAll('.dropdown-item');
  dropdownItemsList.forEach(item => {
    item.addEventListener('click', function (e) {
      e.stopPropagation();
      console.log('Item clicked:', this.innerText);

      // Close the dropdown after clicking an item on both desktop and mobile
      const dropdownMenu = this.closest('.dropdown-menu');
      if (dropdownMenu && dropdownMenu.classList.contains('show')) {
        const toggle = dropdownMenu.closest('.dropdown').querySelector('.dropdown-toggle');
        if (toggle) {
          closeDropdown(toggle, dropdownMenu);
        }
      }
    });
  });

  // Handle window resize - close all dropdowns
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      closeAllDropdowns();
    }, 200);
  });

  // Handle mobile menu collapse - close all dropdowns when main menu closes
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    navMenu.addEventListener('hide.bs.collapse', function () {
      closeAllDropdowns();
    });
  }

  // Prevent any hover effects that might interfere
  const style = document.createElement('style');
  style.textContent = `
    /* Remove any hover dropdown effects */
    .new-navbar .dropdown:hover .dropdown-menu {
      display: none;
    }
    .new-navbar .dropdown .dropdown-menu {
      display: none;
    }
    .new-navbar .dropdown .dropdown-menu.show {
      display: block !important;
    }
    /* Ensure mega dropdown works same way */
    .new-navbar .position-static:hover .mega-dropdown {
      display: none;
    }
    .new-navbar .mega-dropdown.show {
      display: block !important;
    }
  `;
  document.head.appendChild(style);

});