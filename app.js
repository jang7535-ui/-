const STORAGE_KEY = 'onboardingGuideData';

const sampleData = {
  updatedAt: new Date().toISOString().slice(0, 10),
  departments: [
    {
      id: crypto.randomUUID(),
      name: '대표이사',
      parent: '',
      location: '본사',
      owner: '',
      contact: '',
      map: '',
      desc: '회사 전체 경영 및 의사결정을 총괄합니다.'
    },
    {
      id: crypto.randomUUID(),
      name: '성장지원실',
      parent: '대표이사',
      location: '본사 3층 A구역',
      owner: '인사총무 담당자',
      contact: '내선 또는 네이버웍스 문의',
      map: '',
      desc: '인사, 총무, 조직문화, 자산 및 운영 업무를 담당합니다.'
    },
    {
      id: crypto.randomUUID(),
      name: '마케팅본부',
      parent: '대표이사',
      location: '본사 3층 B구역',
      owner: '마케팅 담당자',
      contact: '네이버웍스 문의',
      map: '',
      desc: '브랜드, 캠페인, 외부몰, 콘텐츠 운영을 담당합니다.'
    }
  ],
  programs: [
    { id: crypto.randomUUID(), title: '네이버웍스', category: '업무 시스템', link: '#', desc: '메일, 메신저, 일정, 전사 공지 확인에 사용하는 기본 업무 시스템입니다.' },
    { id: crypto.randomUUID(), title: '클라우디움', category: '문서 관리', link: '#', desc: '문서 작성, 공유, 협업을 위한 문서 관리 시스템입니다.' },
    { id: crypto.randomUUID(), title: '레몬베이스', category: '성과관리', link: '#', desc: '1on1, 목표, 피드백, 성과관리 기록을 확인하는 시스템입니다.' }
  ],
  benefits: [
    { id: crypto.randomUUID(), title: '3식 제공', category: '식사', target: '전 직원', desc: '조식, 중식, 석식을 제공합니다. 운영 시간은 사내 공지를 기준으로 확인해 주세요.' },
    { id: crypto.randomUUID(), title: '생일 포인트', category: '보상·포인트', target: '전 직원', desc: '생일 대상자에게 복지 포인트를 지급합니다.' },
    { id: crypto.randomUUID(), title: '제휴병원', category: '건강', target: '전 직원', desc: '제휴 병원 이용 시 임직원 혜택을 받을 수 있습니다.' }
  ]
};

function getData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return sampleData;
  }
  return JSON.parse(saved);
}

function saveData(data) {
  data.updatedAt = new Date().toISOString().slice(0, 10);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderUserPage() {
  const data = getData();
  const orgTree = document.querySelector('#orgTree');
  const programList = document.querySelector('#programList');
  const benefitList = document.querySelector('#benefitList');
  if (!orgTree || !programList || !benefitList) return;

  const renderDepartments = (items) => {
    orgTree.innerHTML = items.map(dept => `
      <button class="dept-btn" data-id="${dept.id}">
        ${dept.name}
        <small>${dept.parent ? `상위 조직: ${dept.parent}` : '최상위 조직'}</small>
      </button>
    `).join('');

    document.querySelectorAll('.dept-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const dept = data.departments.find(item => item.id === btn.dataset.id);
        document.querySelectorAll('.dept-btn').forEach(item => item.classList.remove('active'));
        btn.classList.add('active');
        document.querySelector('#deptName').textContent = dept.name;
        document.querySelector('#deptDesc').textContent = dept.desc || '등록된 설명이 없습니다.';
        document.querySelector('#deptLocation').textContent = dept.location || '-';
        document.querySelector('#deptOwner').textContent = dept.owner || '-';
        document.querySelector('#deptContact').textContent = dept.contact || '-';
        const img = document.querySelector('#deptMap');
        const ph = document.querySelector('#mapPlaceholder');
        if (dept.map) {
          img.src = dept.map;
          img.style.display = 'block';
          ph.style.display = 'none';
        } else {
          img.removeAttribute('src');
          img.style.display = 'none';
          ph.style.display = 'block';
        }
      });
    });
  };

  const renderPrograms = (items) => {
    programList.innerHTML = items.map(program => `
      <article class="content-card">
        <span class="tag">${program.category || '사내프로그램'}</span>
        <h3>${program.title}</h3>
        <p>${program.desc || ''}</p>
        ${program.link ? `<a href="${program.link}" target="_blank" rel="noopener">바로가기</a>` : ''}
      </article>
    `).join('');
  };

  const renderBenefits = (items) => {
    benefitList.innerHTML = items.map(benefit => `
      <article class="content-card">
        <span class="tag">${benefit.category || '복리후생'}</span>
        <h3>${benefit.title}</h3>
        <p>${benefit.desc || ''}</p>
        <p><b>대상:</b> ${benefit.target || '전 직원'}</p>
      </article>
    `).join('');
  };

  renderDepartments(data.departments);
  renderPrograms(data.programs);
  renderBenefits(data.benefits);
  document.querySelector('#lastUpdated').textContent = `최종 업데이트: ${data.updatedAt}`;

  const searchInput = document.querySelector('#searchInput');
  searchInput.addEventListener('input', () => {
    const keyword = searchInput.value.trim().toLowerCase();
    const includes = (obj) => JSON.stringify(obj).toLowerCase().includes(keyword);
    renderDepartments(data.departments.filter(includes));
    renderPrograms(data.programs.filter(includes));
    renderBenefits(data.benefits.filter(includes));
  });
}

document.addEventListener('DOMContentLoaded', renderUserPage);
