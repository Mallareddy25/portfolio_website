document.addEventListener("DOMContentLoaded", () => {
  
  /*****************************************
   * 1. Global Theme Engine (Light/Dark Mode)
   *****************************************/
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.querySelector(".sun-icon");
  const moonIcon = document.querySelector(".moon-icon");

  // Get initial theme from localStorage or system preference
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme) return savedTheme;
    
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return systemPrefersDark ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    // Sync header toggle icons
    if (theme === "dark") {
      if (sunIcon) sunIcon.style.display = "block";
      if (moonIcon) moonIcon.style.display = "none";
    } else {
      if (sunIcon) sunIcon.style.display = "none";
      if (moonIcon) moonIcon.style.display = "block";
    }
  };

  // Immediate invocation on document load
  const currentTheme = getInitialTheme();
  applyTheme(currentTheme);

  // Attachment of button toggle listener
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const activeTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }


  /*****************************************
   * 2. Mobile Menu Navigation Overlay Drawer
   *****************************************/
  const burgerBtn = document.getElementById("burgerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", () => {
      mobileDrawer.classList.add("open");
    });
  }

  if (closeDrawerBtn && mobileDrawer) {
    closeDrawerBtn.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
    });
  }

  // Dismiss drawer when clicking outside the menu box
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) {
        mobileDrawer.classList.remove("open");
      }
    });
  }


  /*****************************************
   * 3. Home Page Typing Text Animation
   *****************************************/
  const typedTextEl = document.getElementById("typedText");
  if (typedTextEl) {
    const roles = ["Software Developer.", "Front End Explorer.", "UI/UX Enthusiast.", "Problem Solver."];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeAnimation = () => {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        // Deleting characters
        typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Faster speed during deletion
      } else {
        // Typing characters
        typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120; // Natural typing speed
      }

      // Check boundary conditions
      if (!isDeleting && charIndex === currentRole.length) {
        // Completed typing full phrase, pause at end
        isDeleting = true;
        typingSpeed = 2000; // Large pause at full text
      } else if (isDeleting && charIndex === 0) {
        // Completed deleting, swap to next role phrase
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Small delay before typing next phrase
      }

      setTimeout(typeAnimation, typingSpeed);
    };

    // Trigger typing loops after short delay
    setTimeout(typeAnimation, 1000);
  }


  /*****************************************
   * 4. Services Page Budget Quote Calculator
   *****************************************/
  const setupEstimatorWidget = () => {
    const scopeContainer = document.getElementById("estimatorScope");
    const visualContainer = document.getElementById("estimatorVisual");
    const deliveryContainer = document.getElementById("estimatorDelivery");
    const priceDisplay = document.getElementById("estimatorPrice");
    const descDisplay = document.getElementById("estimatorDesc");

    if (!scopeContainer || !visualContainer || !deliveryContainer || !priceDisplay || !descDisplay) {
      return; // Element not present on current viewport page
    }

    const calculateQuote = () => {
      const activeScope = scopeContainer.querySelector(".estimator-option.active");
      const activeVisual = visualContainer.querySelector(".estimator-option.active");
      const activeDelivery = deliveryContainer.querySelector(".estimator-option.active");

      if (!activeScope || !activeVisual || !activeDelivery) return;

      const basePrice = parseInt(activeScope.getAttribute("data-value"), 10);
      const visualPrice = parseInt(activeVisual.getAttribute("data-value"), 10);
      const deliveryPrice = parseInt(activeDelivery.getAttribute("data-value"), 10);

      const scopeLabel = activeScope.getAttribute("data-label");
      const visualLabel = activeVisual.getAttribute("data-label");
      const deliveryLabel = activeDelivery.getAttribute("data-label");

      const total = basePrice + visualPrice + deliveryPrice;

      // Render calculations
      priceDisplay.textContent = `$${total}`;
      descDisplay.textContent = `${scopeLabel} + ${visualLabel} + ${deliveryLabel}`;
    };

    // Attach click events to all option blocks
    const attachOptionListeners = (container) => {
      const options = container.querySelectorAll(".estimator-option");
      options.forEach(option => {
        option.addEventListener("click", () => {
          options.forEach(opt => opt.classList.remove("active"));
          option.classList.add("active");
          calculateQuote();
        });
      });
    };

    attachOptionListeners(scopeContainer);
    attachOptionListeners(visualContainer);
    attachOptionListeners(deliveryContainer);

    // Initial calculation
    calculateQuote();
  };

  setupEstimatorWidget();


  /*****************************************
   * 5. Toast Alert Notification System
   *****************************************/
  const toastContainer = document.getElementById("toastContainer");

  const showToast = (message, type = "success") => {
    if (!toastContainer) return;

    // Create Toast elements
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    // Icon template
    let iconSvg = "";
    if (type === "success") {
      iconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>`;
    } else {
      iconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>`;
    }

    toast.innerHTML = `
      <span class="toast-icon">${iconSvg}</span>
      <span>${message}</span>
    `;

    // Append toast inside notification area
    toastContainer.appendChild(toast);

    // Dynamic slide in
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);

    // Automatic disposal
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.remove();
      }, 350); // Match transit timing rules
    }, 4000);
  };


  /*****************************************
   * 6. Contact Form Validation & Submission
   *****************************************/
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      // Check required inputs
      if (!firstName) {
        showToast("First name is required.", "error");
        document.getElementById("firstName").focus();
        return;
      }

      if (!email) {
        showToast("Email address is required.", "error");
        document.getElementById("email").focus();
        return;
      }

      // Regex validation for proper email structure
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast("Please enter a valid email address.", "error");
        document.getElementById("email").focus();
        return;
      }

      if (!message) {
        showToast("Please write a message.", "error");
        document.getElementById("message").focus();
        return;
      }

      // If valid, submit message demo
      const fullName = lastName ? `${firstName} ${lastName}` : firstName;
      showToast(`Thank you, ${fullName}! Your message has been sent successfully.`, "success");
      
      // Reset form controls
      contactForm.reset();
    });
  }


  /*****************************************
   * 7. Copyright Calendar Year Sync
   *****************************************/
  const copyrightYearEl = document.getElementById("copyrightYear");
  if (copyrightYearEl) {
    copyrightYearEl.textContent = new Date().getFullYear();
  }


  /*****************************************
   * 8. Projects Showcase Category Filter
   *****************************************/
  const setupProjectsFilter = () => {
    const filterContainer = document.getElementById("projectsFilter");
    if (!filterContainer) return; // Showcase not present on the current page view

    const filterBtns = filterContainer.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card-wrapper");

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        // Toggle active button highlight classes
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const selectedFilter = btn.getAttribute("data-filter");

        // Animate cards visibility based on selected tags
        projectCards.forEach(card => {
          const cardCategories = card.getAttribute("data-category").split(" ");
          
          if (selectedFilter === "all" || cardCategories.includes(selectedFilter)) {
            card.classList.remove("hide");
            // Trigger opacity animation
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
            }, 50);
          } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.95)";
            // Add hide class after transition completes
            setTimeout(() => {
              card.classList.add("hide");
            }, 300);
          }
        });
      });
    });
  };

  setupProjectsFilter();

});
