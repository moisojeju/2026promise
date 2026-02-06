// DOM이 로드되면 실행
document.addEventListener('DOMContentLoaded', function() {

    // 네비게이션 스크롤 효과
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // 부드러운 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 스크롤 애니메이션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들
    const animateElements = document.querySelectorAll('.step-card, .feature-card, .ai-card, .program-card, .pricing-card');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // 폼 제출 처리
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // 폼 유효성 검사
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const childName = document.getElementById('child-name').value;
            const age = document.getElementById('age').value;

            if (!name || !phone || !childName || !age) {
                alert('필수 항목을 모두 입력해주세요.');
                e.preventDefault();
                return;
            }

            // 제출 확인 (사용자에게 알림)
            const confirmSubmit = confirm(`무료 체험 신청을 하시겠습니까?\n\n학부모 성함: ${name}\n연락처: ${phone}\n자녀 이름: ${childName}`);

            if (!confirmSubmit) {
                e.preventDefault();
                return;
            }

            // 제출 버튼 비활성화 (중복 제출 방지)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = '신청 중...';

            // 폼은 실제로 FormSubmit.co로 전송됩니다
            // 성공 시 FormSubmit에서 제공하는 페이지로 리다이렉트됩니다
        });
    }

    // 통계 숫자 애니메이션
    const animateNumbers = (element, target) => {
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    };

    // 히어로 통계 숫자 애니메이션
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const statNumbers = entry.target.querySelectorAll('.stat-number');

                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));

                    if (!isNaN(number)) {
                        stat.textContent = '0';
                        animateNumbers(stat, number);

                        // 원래 텍스트 형식 복원
                        setTimeout(() => {
                            stat.textContent = text;
                        }, 2000);
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statObserver.observe(heroStats);
    }

    // 모바일 메뉴 토글 (필요시 추가)
    const createMobileMenu = () => {
        const nav = document.querySelector('.nav');
        const header = document.querySelector('.header .container');

        // 햄버거 메뉴 버튼 생성
        const menuBtn = document.createElement('button');
        menuBtn.className = 'mobile-menu-btn';
        menuBtn.innerHTML = '☰';
        menuBtn.style.cssText = `
            display: none;
            font-size: 1.5rem;
            background: none;
            border: none;
            color: var(--primary-blue);
            cursor: pointer;
        `;

        // 모바일에서만 표시
        if (window.innerWidth <= 768) {
            menuBtn.style.display = 'block';
            header.appendChild(menuBtn);

            menuBtn.addEventListener('click', () => {
                nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = 'white';
                nav.style.padding = '1rem';
                nav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            });
        }
    };

    // 반응형 체크
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            const nav = document.querySelector('.nav');
            nav.style.display = 'flex';
            nav.style.position = 'static';
            nav.style.flexDirection = 'row';
        }
    });

    // 페이지 로드 시 맨 위로
    window.scrollTo(0, 0);

    // 콘솔 환영 메시지
    console.log('%c🥋 우리동네하백태권도', 'font-size: 24px; font-weight: bold; color: #1e3a8a;');
    console.log('%cAI 기반 태권도 융복합 명상 프로그램', 'font-size: 14px; color: #6b7280;');
});

// 페이지 로딩 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 외부 클릭시 모바일 메뉴 닫기
document.addEventListener('click', (e) => {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');

    if (menuBtn && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
        if (window.innerWidth <= 768) {
            nav.style.display = 'none';
        }
    }
});
