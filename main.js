/* =============================================
   MPUTI CIVIL AND CONSTRUCTION
   Main JavaScript
   ============================================= */

/* --- NAVBAR SCROLL EFFECT --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* --- MOBILE HAMBURGER --- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
  spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

/* Close nav on link click */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

/* --- SCROLL REVEAL --- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* --- ACTIVE NAV LINK ON SCROLL --- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* --- CONTACT FORM (EmailJS / mailto fallback) ---
   Using mailto: as the zero-dependency fallback.
   To connect to EmailJS, replace the submit handler below
   with the EmailJS version in SETUP_INSTRUCTIONS.txt      */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formSuccess.style.display = 'none';
  formError.style.display = 'none';

  // Collect values
  const fullName    = document.getElementById('fullName').value.trim();
  const email       = document.getElementById('email').value.trim();
  const phone       = document.getElementById('phone').value.trim();
  const service     = document.getElementById('service').value;
  const budget      = document.getElementById('budget').value;
  const description = document.getElementById('description').value.trim();

  // Basic validation
  if (!fullName || !email || !service || !description) {
    formError.textContent = 'Please fill in all required fields.';
    formError.style.display = 'block';
    return;
  }

  // Show loading state
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline';
  submitBtn.disabled = true;

  /* -----------------------------------------------
     OPTION A: mailto fallback (works without a backend)
     ----------------------------------------------- */
  const subject = encodeURIComponent(`Mputi Website Enquiry — ${service}`);
  const body = encodeURIComponent(
    `New enquiry from Mputi Civil & Construction website\n\n` +
    `Full Name: ${fullName}\n` +
    `Email: ${email}\n` +
    `Phone: ${phone || 'Not provided'}\n` +
    `Service Required: ${service}\n` +
    `Budget Range: ${budget || 'Not specified'}\n\n` +
    `Project Description:\n${description}`
  );
  const mailtoLink = `mailto:info@mphaleprojects.co.za?subject=${subject}&body=${body}`;

  // Small delay for UX, then open mail client
  setTimeout(() => {
    window.location.href = mailtoLink;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
    submitBtn.disabled = false;
    formSuccess.style.display = 'block';
    form.reset();
  }, 800);

  /* -----------------------------------------------
     OPTION B: EmailJS (uncomment after setup)
     See SETUP_INSTRUCTIONS.txt for full guide.
     ----------------------------------------------- */
  /*
  try {
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      from_name: fullName,
      from_email: email,
      phone: phone,
      service: service,
      budget: budget,
      description: description,
      to_email: 'info@mphaleprojects.co.za',
    }, 'YOUR_PUBLIC_KEY');

    formSuccess.style.display = 'block';
    form.reset();
  } catch (err) {
    formError.textContent = 'Something went wrong. Please email us directly at info@mphaleprojects.co.za';
    formError.style.display = 'block';
    console.error('EmailJS error:', err);
  } finally {
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
    submitBtn.disabled = false;
  }
  */
});

/* --- SMOOTH SCROLL OFFSET FOR FIXED NAV --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* --- LOGO FALLBACK (if logo.png not placed yet) --- */
document.querySelectorAll('.logo-img, .footer-logo').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fallback = document.createElement('span');
    fallback.style.cssText = `
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 20px;
      font-weight: 800;
      color: #C8A84B;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    `;
    fallback.textContent = 'MPUTI CC';
    img.parentNode.insertBefore(fallback, img.nextSibling);
  });
});
