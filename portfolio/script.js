/* Smooth Slide Scroll */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault()
    const target = document.querySelector(link.getAttribute('href'))
    window.scrollTo({
      top: target.offsetTop - 80,
      behavior: 'smooth'
    })
  })
})

/* Active Nav Highlight */
window.addEventListener('scroll', () => {
  let fromTop = window.scrollY + 150
  document.querySelectorAll('.nav-link').forEach(link => {
    const section = document.querySelector(link.getAttribute('href'))
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      link.classList.add('active')
    } else {
      link.classList.remove('active')
    }
  })
})

/* Reveal Animation */
const reveals = document.querySelectorAll('.reveal')
window.addEventListener('scroll', () => {
  reveals.forEach(r => {
    const top = r.getBoundingClientRect().top
    if (top < window.innerHeight - 100) {
      r.classList.add('active')
    }
  })
})

/* Modal */
const modal = document.getElementById('modal')
const modalTitle = document.getElementById('modal-title')

function openModal(title) {
  modalTitle.innerText = title
  modal.classList.add('active')
}

function closeModal() {
  modal.classList.remove('active')
}

