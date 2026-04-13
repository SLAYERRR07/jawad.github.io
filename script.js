$(document).ready(function () {
  // Sticky Navbar + Scroll Button
  $(window).scroll(function () {
    if (this.scrollY > 20) {
      $('.navbar').addClass("sticky");
    } else {
      $('.navbar').removeClass("sticky");
    }

    if (this.scrollY > 500) {
      $('.scroll-up-btn').addClass("show");
    } else {
      $('.scroll-up-btn').removeClass("show");
    }
  });

  // Scroll Up
  $('.scroll-up-btn').click(function () {
    $('html').animate({ scrollTop: 0 });
    $('html').css("scrollBehavior", "auto");
  });

  // Smooth Scroll
  $('.navbar .menu li a').click(function () {
    $('html').css("scrollBehavior", "smooth");
    $('.navbar .menu').removeClass("active");
    $('.menu-toggle i').removeClass("active");
  });

  // Mobile Menu Toggle
  $('.menu-toggle').click(function () {
    $('.navbar .menu').toggleClass("active");
    $('.menu-toggle i').toggleClass("active");
  });

  // Typed Text
  new Typed(".typing", {
    strings: [
      "AI Engineer",
      "ML Engineer",
      "Deep Learning Engineer",
      "Agentic AI Developer",
      "LLM Engineer",
      "Automation Developer",
      "Web Developer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
  });

  new Typed(".typing-2", {
    strings: [
      "AI Engineer",
      "ML Engineer",
      "Deep Learning Engineer",
      "Agentic AI Developer",
      "LLM Engineer",
      "Automation Developer",
      "Web Developer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
  });

  // Ensure all CV download links work
  $('.cv-download').each(function () {
    $(this).attr('href', './Muhammad_Jawad_CV.pdf');
    $(this).attr('download', 'Muhammad_Jawad_CV.pdf');
  });

  // Contact Form Submission
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const formData = new FormData(form);

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      status.textContent = "";
      status.className = "form-status";

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          status.textContent = "Message sent successfully. I will get back to you soon!";
          status.classList.add("success");
          form.reset();
        } else {
          status.textContent = "Something went wrong. Please try again.";
          status.classList.add("error");
        }
      } catch (error) {
        status.textContent = "Network error. Please try again later.";
        status.classList.add("error");
      }

      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    });
  }
});