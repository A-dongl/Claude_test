/* ===================================
   메인 인터랙션 스크립트
   =================================== */

// ----- DOM 준비 후 실행 -----
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initScrollSpy();
  initRevealOnScroll();
  initSkillBars();
  initContactForm();
});

/* ===================================
   1. 다크/라이트 모드 토글
   =================================== */
function initTheme() {
  const htmlEl    = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  // localStorage에 저장된 테마 또는 시스템 설정 적용
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;

  if (isDark) enableDark();

  toggleBtn.addEventListener('click', () => {
    if (htmlEl.classList.contains('dark')) {
      disableDark();
    } else {
      enableDark();
    }
  });

  function enableDark() {
    htmlEl.classList.add('dark');
    themeIcon.className = 'fa-solid fa-sun text-yellow-400';
    localStorage.setItem('theme', 'dark');
  }

  function disableDark() {
    htmlEl.classList.remove('dark');
    themeIcon.className = 'fa-solid fa-moon text-gray-600 dark:text-gray-300';
    localStorage.setItem('theme', 'light');
  }
}

/* ===================================
   2. 모바일 햄버거 메뉴
   =================================== */
function initMobileMenu() {
  const menuBtn    = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // 모바일 메뉴 링크 클릭 시 메뉴 닫기
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/* ===================================
   3. 스크롤 스파이 네비게이션
      (Intersection Observer API)
   =================================== */
function initScrollSpy() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActive(navLinks, id);
          setActive(mobileLinks, id);
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px', // 뷰포트 중간 부분 기준으로 활성화
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));

  function setActive(links, activeId) {
    links.forEach(link => {
      const href = link.getAttribute('href'); // "#about" 형태
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

/* ===================================
   4. 스크롤 시 섹션 reveal 애니메이션
   =================================== */
function initRevealOnScroll() {
  // reveal 클래스 대상 요소에 자동 추가
  const targets = document.querySelectorAll(
    '.timeline-card, .project-card, .edu-card, .skill-item, .contact-card, #about .grid > *'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // 한 번만 실행
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach(el => observer.observe(el));
}

/* ===================================
   5. 스킬 프로그레스 바 애니메이션
      (섹션 진입 시 width 채우기)
   =================================== */
function initSkillBars() {
  const skillsSection = document.getElementById('skills');
  const bars = document.querySelectorAll('.skill-bar-fill');

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        bars.forEach(bar => {
          const target = bar.getAttribute('data-width');
          // 다음 프레임에서 적용해야 CSS transition이 동작함
          requestAnimationFrame(() => {
            bar.style.width = target + '%';
          });
        });
      }
    },
    { threshold: 0.3 }
  );

  if (skillsSection) observer.observe(skillsSection);
}

/* ===================================
   6. 연락처 폼 제출 핸들링
      (실제 전송은 Formspree 등 연동 필요)
   =================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // 버튼 상태 변경
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-check mr-2"></i>전송되었습니다!';
    btn.disabled = true;
    btn.classList.add('opacity-75', 'cursor-not-allowed');

    // 3초 후 초기화
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      btn.classList.remove('opacity-75', 'cursor-not-allowed');
      form.reset();
    }, 3000);
  });
}

/* ===================================
   7. 스무스 스크롤 (구형 브라우저 대비)
      html { scroll-behavior: smooth } 로
      대부분 커버되지만, 앵커 클릭 시
      navbar 높이만큼 오프셋 보정
   =================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navbarHeight = document.getElementById('navbar').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});
