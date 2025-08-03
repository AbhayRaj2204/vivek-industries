// Contact page specific JavaScript

// Contact form handling
function setupContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Basic validation
      if (!data.name || !data.phone || !data.email || !data.subject || !data.message) {
        window.VivekIndustries.showNotification("Please fill in all required fields.", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        window.VivekIndustries.showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Phone validation (basic)
      const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(data.phone.replace(/\s/g, ""))) {
        window.VivekIndustries.showNotification("Please enter a valid phone number.", "error");
        return;
      }

      // Simulate form submission (to Google Apps Script)
      const submitBtn = contactForm.querySelector(".form-btn");
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      // Replace this URL with your actual Apps Script Web App URL
      const webAppUrl = "https://script.google.com/macros/s/AKfycbyV-3HZbIvziRdkTo7UgfDMuu78Px0bvv1IJ69gzIhVS7ibbASSDARu-8BAuR56YVrU/exec";

      fetch(webAppUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(data).toString(),
      })
        .then((res) => res.json())
        .then((response) => {
          if (response.success) {
            window.VivekIndustries.showNotification("Message sent successfully! We will get back to you soon.", "success");
            contactForm.reset();

            const formGroups = contactForm.querySelectorAll(".form-group");
            formGroups.forEach((group) => {
              group.classList.remove("focused");
            });
          } else {
            window.VivekIndustries.showNotification(response.message || "Something went wrong.", "error");
          }
        })
        .catch((err) => {
          console.error("Error:", err);
          window.VivekIndustries.showNotification("Failed to send message. Please try again later.", "error");
        })
        .finally(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        });
    });
  }
}


// Handle form input animations
function setupFormAnimations() {
  const formGroups = document.querySelectorAll(".form-group")

  formGroups.forEach((group) => {
    const input = group.querySelector("input, textarea, select")
    const label = group.querySelector("label")

    if (input && label) {
      input.addEventListener("focus", () => {
        group.classList.add("focused")
      })

      input.addEventListener("blur", () => {
        if (!input.value) {
          group.classList.remove("focused")
        }
      })

      // Handle select elements
      if (input.tagName === "SELECT") {
        input.addEventListener("change", () => {
          if (input.value) {
            group.classList.add("focused")
          } else {
            group.classList.remove("focused")
          }
        })
      }

      // Check if input has value on load
      if (input.value) {
        group.classList.add("focused")
      }
    }
  })
}

// Initialize contact page features
document.addEventListener("DOMContentLoaded", () => {
  setupContactForm()
  setupFormAnimations()
})
