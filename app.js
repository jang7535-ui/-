const STORAGE_KEY = 'onboardingGuideData';

const makeId = () => {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const sampleData = {
  updatedAt: new Date().toISOString().slice(0, 10),
  departments: [
    {
      id: makeId(),
      type: 'org',
      name: '경영지원본부',
      parent: '',
      members: ['이옥선'],
      location: '본사 3층',
      owner: '경영지원 담당자',
      contact: '네이버웍스 문의',
      map: '',
      desc: '인사, 총무, 재무, 회계 등 경영지원 기능을 담당합니다.'
    },
    {
      id: makeId(),
      type: 'dept',
      name: '인사지원실',
      parent: '경영지원본부',
      members: ['이종섭', '김지은', '장원준'],
      location: '본사 3층 A구역',
      owner: '인사지원실',
      contact: '네이버웍스 문의',
      map: '',
      desc: '채용, 평가, 교육, 조직문화, 총무 운영을 담당합니다.'
    },
    {
      id: makeId(),
      type: 'dept',
      name: '재무회계팀',
      parent: '경영지원본부',
      members: ['재무회계 담당자'],
      location: '본사 3층 B구역',
      owner: '재무회계팀',
      contact: '네이버웍스 문의',
      map: '',
      desc: '회계, 자금, 세무, 정산 업무를 담당합니다.'
    },
    {
      id: makeId(),
      type: 'org',
      name: '마케팅본부',
      parent: '',
      members: ['본부장'],
      location: '본사 3층',
      owner: '마케팅 담당자',
      contact: '네이버웍스 문의',
      map: '',
      desc: '브랜드, 캠페인, 외부몰, 콘텐츠 운영을 담당합니다.'
    }
  ],
  programs: [
    { id: makeId(), title: '네이버웍스', category: '업무 시스템', link: '#', desc: '메일, 메신저, 일정, 전사 공지 확인에 사용하는 기본 업무 시스템입니다.' },
    { id: makeId(), title: '클라우디움', category: '문서 관리', link: '#', desc: '문서 작성, 공유, 협업을 위한 문서 관리 시스템입니다.' },
    { id: makeId(), title: '레몬베이스', category: '성과관리', link: '#', desc: '1on1, 목표, 피드백, 성과관리 기록을 확인하는 시스템입니다.' }
  ],
  benefits: [
    { id: makeId(), title: '3식 제공', category: '식사', target: '전 직원', desc: '조식, 중식, 석식을 제공합니다. 운영 시간은 사내 공지를 기준으로 확인해 주세요.' },
    { id: makeId(), title: '생일 포인트', category: '보상·포인트', target: '전 직원', desc: '생일 대상자에게 복지 포인트를 지급합니다.' },
    { id: makeId(), title: '제휴병원', category: '건강', target: '전 직원', desc: '제휴 병원 이용 시 임직원 혜택을 받을 수 있습니다.' }
  ]
};

function normalizeData(data) {
  data.departments = (data.departments || []).map(item => ({
    ...item,
    type: item.type || (item.parent ? 'dept' : 'org'),
    members: Array.isArray(item.members)
      ? item.members
      : String(item.members || '')
          .split(/\n|,/)
          .map(v => v.trim())
          .filter(Boolean)
  }));
  data.programs = data.programs || [];
  data.benefits = data.benefits || [];
  return data;
}

function getData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return normalizeData(structuredClone(sampleData));
  }
  try {
    return normalizeData(JSON.parse(saved));
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return normalizeData(structuredClone(sampleData));
  }
}

function saveData(data) {
  data.updatedAt = new Date().toISOString().slice(0, 10);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeData(data)));
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[ch]));
}

function renderUserPage() {
  const data = getData();
  const orgRootList = document.querySelector('#orgRootList');
  const programList = document.querySelector('#programList');
  const benefitList = document.querySelector('#benefitList');
  if (!orgRootList || !programList || !benefitList) return;

  const roots = () => data.departments.filter(item => !item.parent || item.type === 'org');
  const childrenOf = (name) => data.departments.filter(item => item.parent === name);

  const setMap = (item) => {
    const img = document.querySelector('#deptMap');
    const ph = document.querySelector('#mapPlaceholder');
    if (item.map) {
      img.src = item.map;
      img.style.display = 'block';
      ph.style.display = 'none';
    } else {
      img.removeAttribute('src');
      img.style.display = 'none';
      ph.style.display = 'block';
    }
  };

  const showDetail = (item) => {
    const children = childrenOf(item.name);
    const members = item.members || [];
    document.querySelector('#orgType').textContent = item.type === 'org' ? '상위조직' : '부서';
    document.querySelector('#deptName').textContent = item.name;
    document.querySelector('#deptLocation').textContent = item.location || '-';
    document.querySelector('#deptOwner').textContent = item.owner || '-';
    document.querySelector('#deptContact').textContent = item.contact || '-';
    document.querySelector('#deptDesc').textContent = item.desc || '등록된 설명이 없습니다.';
    document.querySelector('#orgChildren').innerHTML = `
      <div class="org-current"><b>${escapeHtml(item.name)}</b></div>
      ${members.map(name => `<div class="org-line person">ㄴ ${escapeHtml(name)}</div>`).join('')}
      ${children.map(child => `<button class="org-line child-org" data-id="${child.id}" type="button">ㄴ ${escapeHtml(child.name)}</button>`).join('')}
      ${!members.length && !children.length ? '<p class="empty-text">등록된 구성원 또는 하위부서가 없습니다.</p>' : ''}
    `;
    document.querySelectorAll('.child-org').forEach(btn => {
      btn.addEventListener('click', () => {
        const child = data.departments.find(d => d.id === btn.dataset.id);
        if (child) showDetail(child);
      });
    });
    setMap(item);
  };

  const renderRootList = (items) => {
    orgRootList.innerHTML = items.map(item => `
      <button class="dept-btn" data-id="${item.id}" type="button">
        ${escapeHtml(item.name)}
        <small>${item.type === 'org' ? '상위조직' : '부서'} · 구성원 ${(item.members || []).length}명 · 하위부서 ${childrenOf(item.name).length}개</small>
      </button>
    `).join('') || '<p class="empty-text">등록된 조직이 없습니다.</p>';

    document.querySelectorAll('.dept-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = data.departments.find(d => d.id === btn.dataset.id);
        document.querySelectorAll('.dept-btn').forEach(el => el.classList.remove('active'));
        btn.classList.add('active');
        if (item) showDetail(item);
      });
    });
  };

  const renderPrograms = (items) => {
    programList.innerHTML = items.map(program => `
      <article class="content-card">
        <span class="tag">${escapeHtml(program.category || '사내프로그램')}</span>
        <h3>${escapeHtml(program.title)}</h3>
        <p>${escapeHtml(program.desc || '')}</p>
        ${program.link ? `<a href="${escapeHtml(program.link)}" target="_blank" rel="noopener">바로가기</a>` : ''}
      </article>
    `).join('');
  };

  const renderBenefits = (items) => {
    benefitList.innerHTML = items.map(benefit => `
      <article class="content-card">
        <span class="tag">${escapeHtml(benefit.category || '복리후생')}</span>
        <h3>${escapeHtml(benefit.title)}</h3>
        <p>${escapeHtml(benefit.desc || '')}</p>
        <p><b>대상:</b> ${escapeHtml(benefit.target || '전 직원')}</p>
      </article>
    `).join('');
  };

  renderRootList(roots());
  renderPrograms(data.programs);
  renderBenefits(data.benefits);
  document.querySelector('#lastUpdated').textContent = `최종 업데이트: ${data.updatedAt}`;

  const backBtn = document.querySelector('#orgBackBtn');
  backBtn.addEventListener('click', () => {
    document.querySelectorAll('.dept-btn').forEach(el => el.classList.remove('active'));
    document.querySelector('#orgType').textContent = 'Organization Detail';
    document.querySelector('#deptName').textContent = '조직을 선택하세요';
    document.querySelector('#orgChildren').innerHTML = '';
    document.querySelector('#deptLocation').textContent = '-';
    document.querySelector('#deptOwner').textContent = '-';
    document.querySelector('#deptContact').textContent = '-';
    document.querySelector('#deptDesc').textContent = '상위조직 또는 부서를 클릭하면 소속 구성원과 하위 부서가 표시됩니다.';
    setMap({});
  });

  const searchInput = document.querySelector('#searchInput');
  searchInput.addEventListener('input', () => {
    const keyword = searchInput.value.trim().toLowerCase();
    const includes = (obj) => JSON.stringify(obj).toLowerCase().includes(keyword);
    if (!keyword) {
      renderRootList(roots());
    } else {
      renderRootList(data.departments.filter(includes));
    }
    renderPrograms(data.programs.filter(includes));
    renderBenefits(data.benefits.filter(includes));
  });
}

document.addEventListener('DOMContentLoaded', renderUserPage);
