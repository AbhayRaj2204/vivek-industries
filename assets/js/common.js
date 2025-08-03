// Common JavaScript functionality for all pages

// DOM Elements
const navbar = document.getElementById("navbar")
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("nav-menu")

// Mobile Navigation Toggle
if (hamburger && navMenu) {
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation()
    navMenu.classList.toggle("active")
    hamburger.classList.toggle("active")

    // Reset dropdown states when opening/closing menu
    if (!navMenu.classList.contains("active")) {
      document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
        dropdown.classList.remove("active")
      })
      document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
        submenu.classList.remove("active")
      })
    }
  })

  // Close mobile menu when clicking on regular nav links
  document.querySelectorAll(".nav-link:not(.dropdown-toggle)").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        navMenu.classList.remove("active")
        hamburger.classList.remove("active")
      }
    })
  })

  // Prevent menu from closing when clicking inside it
  navMenu.addEventListener("click", (e) => {
    e.stopPropagation()
  })

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 768 && navMenu.classList.contains("active")) {
      if (!e.target.closest(".nav-menu") && !e.target.closest(".hamburger")) {
        navMenu.classList.remove("active")
        hamburger.classList.remove("active")
        // Reset dropdown states
        document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
          dropdown.classList.remove("active")
        })
        document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
          submenu.classList.remove("active")
        })
      }
    }
  })
}

// Handle submenu interactions on mobile
function setupMobileSubmenus() {
  const dropdownToggles = document.querySelectorAll(".dropdown-toggle")
  const submenuToggles = document.querySelectorAll(".submenu-toggle")

  // Handle main dropdown toggles
  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault()
        e.stopPropagation()

        const dropdown = toggle.parentElement
        const isActive = dropdown.classList.contains("active")

        // Close all other dropdowns
        document.querySelectorAll(".nav-dropdown").forEach((item) => {
          if (item !== dropdown) {
            item.classList.remove("active")
          }
        })

        // Close all submenus when closing main dropdown
        if (isActive) {
          document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
            submenu.classList.remove("active")
          })
        }

        // Toggle current dropdown
        dropdown.classList.toggle("active")
      }
    })
  })

  // Handle submenu toggles
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault()
        e.stopPropagation()

        const submenu = toggle.parentElement
        const isActive = submenu.classList.contains("active")

        // Close other submenus in the same dropdown
        const parentDropdown = submenu.closest(".nav-dropdown")
        if (parentDropdown) {
          parentDropdown.querySelectorAll(".dropdown-submenu").forEach((item) => {
            if (item !== submenu) {
              item.classList.remove("active")
            }
          })
        }

        // Toggle current submenu
        submenu.classList.toggle("active")
      }
    })
  })

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      if (!e.target.closest(".nav-dropdown") && !e.target.closest(".hamburger")) {
        document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
          dropdown.classList.remove("active")
        })
        document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
          submenu.classList.remove("active")
        })
      }
    }
  })

  // Close mobile menu when clicking on actual links (not toggles)
  document.querySelectorAll(".dropdown-item").forEach((item) => {
    if (item.hasAttribute("href")) {
      item.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove("active")
          hamburger.classList.remove("active")
          // Reset all dropdown states
          document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
            dropdown.classList.remove("active")
          })
          document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
            submenu.classList.remove("active")
          })
        }
      })
    }
  })
}

// Navbar scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Add animation classes and observe elements
function addScrollAnimations() {
  // Section headers
  document.querySelectorAll(".section-header").forEach((el) => {
    el.classList.add("fade-in")
    observer.observe(el)
  })

  // Fade in elements
  document.querySelectorAll(".fade-in-element").forEach((el, index) => {
    el.classList.add("fade-in")
    el.style.animationDelay = `${index * 0.2}s`
    observer.observe(el)
  })

  // Slide in left elements
  document.querySelectorAll(".slide-left-element").forEach((el, index) => {
    el.classList.add("slide-in-left")
    el.style.animationDelay = `${index * 0.2}s`
    observer.observe(el)
  })

  // Slide in right elements
  document.querySelectorAll(".slide-right-element").forEach((el, index) => {
    el.classList.add("slide-in-right")
    el.style.animationDelay = `${index * 0.2}s`
    observer.observe(el)
  })
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === "success" ? "fa-check-circle" : type === "error" ? "fa-exclamation-circle" : "fa-info-circle"}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === "success" ? "#10B981" : type === "error" ? "#EF4444" : "#3B82F6"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
    `

  const content = notification.querySelector(".notification-content")
  content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.75rem;
    `

  const closeBtn = notification.querySelector(".notification-close")
  closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        opacity: 0.8;
        transition: opacity 0.2s;
    `

  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => notification.remove(), 300)
  })

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(400px)"
      setTimeout(() => notification.remove(), 300)
    }
  }, 5000)
}

// Smooth scrolling function
function smoothScrollTo(element, duration = 1000) {
  const targetPosition = element.offsetTop - 80
  const startPosition = window.pageYOffset
  const distance = targetPosition - startPosition
  let startTime = null

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime
    const timeElapsed = currentTime - startTime
    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
    window.scrollTo(0, run)
    if (timeElapsed < duration) requestAnimationFrame(animation)
  }

  function easeInOutQuad(t, b, c, d) {
    t /= d / 2
    if (t < 1) return (c / 2) * t * t + b
    t--
    return (-c / 2) * (t * (t - 2) - 1) + b
  }

  requestAnimationFrame(animation)
}

// Add ripple effect to buttons
function addRippleEffect() {
  const buttons = document.querySelectorAll(".btn, .card-btn, .social-link")

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `

      // Add ripple animation CSS if not exists
      if (!document.querySelector("#ripple-styles")) {
        const style = document.createElement("style")
        style.id = "ripple-styles"
        style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `
        document.head.appendChild(style)
      }

      // Ensure button has relative positioning
      if (getComputedStyle(this).position === "static") {
        this.style.position = "relative"
      }

      this.style.overflow = "hidden"
      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })
}

// Keyboard navigation support
function setupKeyboardNavigation() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navMenu.classList.remove("active")
      hamburger.classList.remove("active")
    }
  })
}

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Update the window resize handler
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    // Reset mobile menu states on desktop
    navMenu.classList.remove("active")
    hamburger.classList.remove("active")
    document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
      dropdown.classList.remove("active")
    })
    document.querySelectorAll(".dropdown-submenu").forEach((submenu) => {
      submenu.classList.remove("active")
    })
  }
})

// Initialize common features when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setupMobileSubmenus()
  addScrollAnimations()
  addRippleEffect()
  setupKeyboardNavigation()

  // Add loaded class after a short delay
  setTimeout(() => {
    document.body.classList.add("animations-ready")
  }, 100)
})

// Handle page visibility changes for performance
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    document.querySelectorAll("*").forEach((el) => {
      el.style.animationPlayState = "paused"
    })
  } else {
    // Resume animations when page becomes visible
    document.querySelectorAll("*").forEach((el) => {
      el.style.animationPlayState = "running"
    })
  }
})

// Export functions for external use
window.VivekIndustries = {
  showNotification,
  smoothScrollTo,
  addScrollAnimations,
}
