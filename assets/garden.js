const lines = [
  'The jasmine has climbed the wall.',
  'I left it a ladder of string.',
  'There are easier ways, I know,',
  'to tell the house next door',
  'that somebody here is in love.'
]
const garden = document.querySelector('.garden')
const gate = document.querySelector('#gate')
const seed = document.querySelector('#seed')
const opened = new Set()
garden.querySelectorAll('button').forEach(button => {
  button.onclick = () => {
    const i = Number(button.dataset.i)
    opened.add(i)
    button.classList.add('bloom')
    button.setAttribute('aria-label', lines[i])
    gate.hidden = opened.size !== lines.length
    seed.textContent = gate.hidden ? lines[i] + '\n' + opened.size + ' / 5' : lines.join('\n')
  }
})
gate.onclick = () => document.querySelector('dialog').showModal()

