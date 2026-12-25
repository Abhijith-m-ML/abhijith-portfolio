const projects = [
  ['Kerala-TAX-GURU', 'Privacy-focused multilingual financial legislation RAG.', 'Draft'],
  ['RootTrace AI', 'AI-powered production incident investigation system.', 'Draft'],
  ['LogiNexus AI', 'Disruption-aware logistics intelligence platform.', 'Draft'],
  ['Bank Fraud Detection', 'Real-time machine learning fraud detection system.', 'Draft'],
  ['Vazhikatti', 'Intelligent route optimization application.', 'Draft'],
  ['WakeCall AI', 'Conversational alarm application.', 'Draft']
];

const list = document.querySelector('#project-list');
projects.forEach((p, i) => {
  const el = document.createElement('article');
  el.className = 'project';
  el.innerHTML = `<div class="num">${String(i + 1).padStart(2, '0')}</div><div><h3>${p[0]}</h3><p>${p[1]}</p><div class="tags"><span class="tag">Project concept</span><span class="tag">Details to be added</span></div></div><div class="status">${p[2]}</div>`;
  list.append(el);
});

document.querySelector('#year').textContent = new Date().getFullYear();

const nav = document.querySelector('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 12));

document.querySelector('#theme').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('abhijith-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

if (localStorage.getItem('abhijith-theme') === 'dark') {
  document.body.classList.add('dark');
}
