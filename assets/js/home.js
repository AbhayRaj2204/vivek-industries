// Home page specific JavaScript

// Animated counter for statistics
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number")

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target
          const target = Number.parseInt(counter.getAttribute("data-target"))
          const increment = target / 100
          let current = 0

          const updateCounter = () => {
            if (current < target) {
              current += increment
              counter.textContent = Math.floor(current)
              requestAnimationFrame(updateCounter)
            } else {
              counter.textContent = target
            }
          }

          updateCounter()
          counterObserver.unobserve(counter)
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  counters.forEach((counter) => {
    counterObserver.observe(counter)
  })
}

// Product card interactions
function setupProductCards() {
  const productCards = document.querySelectorAll(".product-card")

  productCards.forEach((card) => {
    let hoverTimeout

    card.addEventListener("mouseenter", () => {
      clearTimeout(hoverTimeout)
      card.style.transform = "translateY(-10px) scale(1.02)"
      card.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
    })

    card.addEventListener("mouseleave", () => {
      hoverTimeout = setTimeout(() => {
        card.style.transform = "translateY(0) scale(1)"
      }, 100)
    })
  })
}

// Floating animation for hero shapes
function animateFloatingShapes() {
  const shapes = document.querySelectorAll(".shape")

  shapes.forEach((shape, index) => {
    let x = 0
    let y = 0
    const speed = 0.002 + index * 0.001
    const radius = 20 + index * 10

    function animate() {
      x += speed
      y += speed * 0.7

      const translateX = Math.sin(x) * radius
      const translateY = Math.cos(y) * radius

      shape.style.transform = `translate(${translateX}px, ${translateY}px)`

      requestAnimationFrame(animate)
    }

    animate()
  })
}

// Parallax effect for sections
function setupParallax() {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const parallaxElements = document.querySelectorAll(".hero-background, .floating-shapes")

    parallaxElements.forEach((element) => {
      const speed = 0.5
      element.style.transform = `translateY(${scrolled * speed}px)`
    })
  })
}

// Initialize home page features
document.addEventListener("DOMContentLoaded", () => {
  animateCounters()
  setupProductCards()
  animateFloatingShapes()
  setupParallax()

  // Add specific animations for home page elements
  const aboutText = document.querySelector(".about-text")
  if (aboutText) {
    aboutText.classList.add("slide-left-element")
  }

  const aboutVisual = document.querySelector(".about-visual")
  if (aboutVisual) {
    aboutVisual.classList.add("slide-right-element")
  }

  // Product cards animation
  document.querySelectorAll(".product-card").forEach((el, index) => {
    el.classList.add("fade-in-element")
    el.style.animationDelay = `${index * 0.2}s`
  })
})
