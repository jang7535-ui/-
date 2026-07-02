function formToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function renderAdminLists() {
  const wrap = document.querySelector('#adminLists');
  if (!wrap) return;
  const data = getData();

  const list = (title, key) => `
    <div class="admin-list-card">
      <h3>${title}</h3>
      ${data[key].map(item => `
        <div class="admin-item">
          <b>${item.name || item.title}</b>
          <p>${item.category || item.parent || item.location || ''}</p>
          <button data-key="${key}" data-id="${item.id}">삭제</button>
        </div>
      `).join('') || '<p>등록된 항목이 없습니다.</p>'}
    </div>
  `;

  wrap.innerHTML = list('조직도', 'departments') + list('사내프로그램', 'programs') + list('복리후생', 'benefits');

  wrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = getData();
      data[btn.dataset.key] = data[btn.dataset.key].filter(item => item.id !== btn.dataset.id);
      saveData(data);
      renderAdminLists();
    });
  });
}

function bindAdminForms() {
  const data = getData();

  document.querySelector('#deptForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const current = getData();
    current.departments.push({ id: crypto.randomUUID(), ...formToObject(e.target) });
    saveData(current);
    e.target.reset();
    renderAdminLists();
  });

  document.querySelector('#programForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const current = getData();
    current.programs.push({ id: crypto.randomUUID(), ...formToObject(e.target) });
    saveData(current);
    e.target.reset();
    renderAdminLists();
  });

  document.querySelector('#benefitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const current = getData();
    current.benefits.push({ id: crypto.randomUUID(), ...formToObject(e.target) });
    saveData(current);
    e.target.reset();
    renderAdminLists();
  });

  document.querySelector('#resetBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    getData();
    renderAdminLists();
  });

  document.querySelector('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onboarding-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  renderAdminLists();
}

document.addEventListener('DOMContentLoaded', bindAdminForms);
