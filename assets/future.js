const range = document.querySelector('#years')
const pages = document.querySelectorAll('article')
const stops = document.querySelectorAll('[data-year]')
function visit(i) {
  range.value = i
  range.setAttribute('aria-valuetext', pages[i].querySelector('small').textContent)
  pages.forEach((page, j) => {
    page.hidden = i !== j
    page.classList.toggle('reveal', i === j)
    stops[j].setAttribute('aria-pressed', i === j)
  })
}
stops.forEach((button, i) => button.onclick = () => visit(i))
range.oninput = () => visit(Number(range.value))
visit(0)
