async function include(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.statusText);
    el.innerHTML = await res.text();
  } catch (err) {
    el.innerHTML = '<div style="padding:8px;color:#c9d1d9;background:#161b22;border:1px solid #30363d;border-radius:6px">No se pudo cargar ' + url + '. Abre el sitio con un servidor local para usar includes.</div>';
  }
}

function initDropdown() {
  const toggle = document.querySelector('.dropdown-toggle');
  const item = toggle ? toggle.closest('.has-dropdown') : null;
  if (!toggle || !item) return;
  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    const open = item.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', (e) => {
    if (item && !item.contains(e.target)) {
      item.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await include('#site-header', 'partials/header.html');
  await include('#sobre-mi', 'partials/sobre-mi.html');
  await include('#proyectos', 'partials/proyectos.html');
  await include('#hobbies', 'partials/hobbies.html');
  await include('#habilidades', 'partials/habilidades.html');
  await include('#site-footer', 'partials/footer.html');
  initDropdown();
});
