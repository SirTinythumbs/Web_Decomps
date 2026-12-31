const catalog = document.querySelector('#catalog')
const projects = catalog.querySelector('.projects')
const count = projects.childElementCount
document.querySelector('#count').textContent = count === 1 ? '1 project' : count + ' projects'

for (const button of document.querySelectorAll('[data-dialog]')) {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.dialog).showModal()
  })
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close())
}

const views = catalog.querySelectorAll('[data-view]')
for (const view of views) {
  view.addEventListener('click', () => {
    projects.classList.toggle('list', view.dataset.view === 'list')
    for (const button of views) button.setAttribute('aria-pressed', String(button === view))
  })
}

const maximize = document.querySelector('#maximize')
function toggleSize() {
  const expanded = catalog.classList.toggle('maximized')
  maximize.title = expanded ? 'Restore' : 'Maximize'
  maximize.setAttribute('aria-label', maximize.title)
}
maximize.addEventListener('click', toggleSize)
catalog.querySelector('.titlebar').addEventListener('dblclick', event => {
  if (!event.target.closest('button')) toggleSize()
})
