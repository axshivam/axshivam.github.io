const menu = document.querySelector('.menu')
const nav = document.querySelector('#navigation')
menu.hidden = false

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? 'Close' : 'Menu'
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== menu) setMenu(false)
})

const form = document.querySelector('form')
const statusText = form.querySelector('[role="status"]')
const submit = form.querySelector('button')

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (submit.disabled) return
  const data = new FormData(form)
  if (!data.get('name').trim() || !data.get('message').trim()) {
    statusText.textContent = 'Please enter your name and a message.'
    return
  }

  submit.disabled = true
  statusText.textContent = 'Sending…'
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 45000)
  try {
    const url = new URL(form.action)
    url.pathname = '/ajax' + url.pathname
    const response = await fetch(url, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    const result = await response.json()
    if (!response.ok || String(result.success) !== 'true') throw new Error('Submission failed')
    statusText.textContent = 'Thanks for getting in touch! Your message was submitted.'
    form.reset()
  } catch {
    statusText.textContent = 'I couldn’t confirm delivery. Please try again or use the email link above.'
  } finally {
    clearTimeout(timeout)
    submit.disabled = false
  }
})
