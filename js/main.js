// ===== BOOKING MODAL =====
const openButtons = document.querySelectorAll('.open-booking')
const modal = document.getElementById('bookingModal')
const closeModal = document.querySelector('.close-modal')

openButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('active')
  })
})

closeModal.addEventListener('click', () => {
  modal.classList.remove('active')
})

window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.classList.remove('active')
  }
})

// ===== SEND TO WHATSAPP =====
document.getElementById('sendBooking').addEventListener('click', () => {
  const name = document.getElementById('name').value
  const date = document.getElementById('date').value
  const guest = document.getElementById('guest').value

  const phone = '628981510244'
  const message = `Halo Beer House Citra Raya 🍻%0A
Nama: ${name}%0A
Tanggal & Waktu: ${date}%0A
Jumlah Tamu: ${guest}`

  window.open(`https://wa.me/${phone}?text=${message}`, '_blank')
})


// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// close menu after click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ===== ACTIVE SECTION ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

