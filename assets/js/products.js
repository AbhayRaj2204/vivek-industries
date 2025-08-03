// Products page specific JavaScript

// Product filtering functionality
function setupProductFiltering() {
  const filterButtons = document.querySelectorAll(".filter-btn")
  const productItems = document.querySelectorAll(".product-item")

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter")

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      button.classList.add("active")

      // Filter products
      productItems.forEach((item) => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "grid"
          item.classList.add("fade-in-element")
        } else {
          item.style.display = "none"
        }
      })
    })
  })
}

// Product search functionality
function setupProductSearch() {
  const searchInput = document.getElementById("product-search")
  const productItems = document.querySelectorAll(".product-item")

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase()

      productItems.forEach((item) => {
        const title = item.querySelector("h3").textContent.toLowerCase()
        const description = item.querySelector("p").textContent.toLowerCase()

        if (title.includes(searchTerm) || description.includes(searchTerm)) {
          item.style.display = "grid"
        } else {
          item.style.display = "none"
        }
      })
    })
  }
}

// Product image gallery
function setupProductGallery() {
  const productImages = document.querySelectorAll(".product-image img")

  productImages.forEach((img) => {
    img.addEventListener("click", () => {
      openImageModal(img.src, img.alt)
    })
  })
}

// Image modal functionality
function openImageModal(src, alt) {
  const modal = document.createElement("div")
  modal.className = "image-modal"
  modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <img src="${src}" alt="${alt}">
                <p>${alt}</p>
            </div>
        </div>
    `

  // Add modal styles
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `

  const modalContent = modal.querySelector(".modal-content")
  modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `

  const modalImg = modal.querySelector("img")
  modalImg.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 8px;
    `

  const modalClose = modal.querySelector(".modal-close")
  modalClose.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 0;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    `

  const modalText = modal.querySelector("p")
  modalText.style.cssText = `
        color: white;
        margin-top: 1rem;
        font-size: 1.1rem;
    `

  // Close modal functionality
  modalClose.addEventListener("click", () => {
    modal.style.opacity = "0"
    setTimeout(() => modal.remove(), 300)
  })

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.opacity = "0"
      setTimeout(() => modal.remove(), 300)
    }
  })

  document.body.appendChild(modal)

  // Animate in
  setTimeout(() => {
    modal.style.opacity = "1"
  }, 10)
}

// Initialize products page features
document.addEventListener("DOMContentLoaded", () => {
  setupProductFiltering()
  setupProductSearch()
  setupProductGallery()

  // Add staggered animation to product items
  const productItems = document.querySelectorAll(".product-item")
  productItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`
  })
})
