/**
 * NovaCell Therapy (노바셀 통치 요법) Official JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Keep the official device price accessible in the System submenu on every page.
  const systemNavLink = document.querySelector('.nav-menu .nav-link[href="system.html"]');
  const systemDropdown = systemNavLink && systemNavLink.closest('.nav-item')
    ? systemNavLink.closest('.nav-item').querySelector('.dropdown-menu')
    : null;
  if (systemDropdown && !systemDropdown.querySelector('.device-price-nav-item')) {
    const isKorean = document.documentElement.lang === 'ko';
    const item = document.createElement('li');
    item.className = 'dropdown-item device-price-nav-item';
    const link = document.createElement('a');
    link.href = isKorean ? '/ko/#device-purchase' : '/en/#device-purchase';
    link.textContent = isKorean ? '공식 의료기기 가격·구매안내' : 'Official Device Price & Purchase';
    item.appendChild(link);
    systemDropdown.appendChild(item);
  }

  // 1. Sticky Navigation Header Scroll Effect
  const header = document.querySelector('.header-main');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const setMobileMenuState = (open) => {
    if (!mobileToggle || !navMenu) return;
    const isOpen = Boolean(open);
    navMenu.classList.toggle('active', isOpen);
    navMenu.setAttribute('aria-hidden', String(!isOpen));
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileToggle.setAttribute(
      'aria-label',
      document.documentElement.lang === 'ko'
        ? (isOpen ? '메뉴 닫기' : '메뉴 열기')
        : (isOpen ? 'Close menu' : 'Open menu')
    );
    document.body.classList.toggle('mobile-menu-open', isOpen);

    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('ri-menu-line', !isOpen);
      icon.classList.toggle('ri-close-line', isOpen);
    }

    if (!isOpen) {
      navMenu.querySelectorAll('.nav-item.open').forEach(item => item.classList.remove('open'));
      navMenu.querySelectorAll('.nav-link[aria-expanded]').forEach(link => link.setAttribute('aria-expanded', 'false'));
    }
  };

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      setMobileMenuState(!navMenu.classList.contains('active'));
    });

    // Toggle one mobile submenu at a time.
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      if (item.querySelector('.dropdown-menu') && link) {
        link.setAttribute('aria-expanded', 'false');
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 1024) {
            e.preventDefault();
            const willOpen = !item.classList.contains('open');
            navItems.forEach(other => {
              if (other !== item) {
                other.classList.remove('open');
                const otherLink = other.querySelector('.nav-link[aria-expanded]');
                if (otherLink) otherLink.setAttribute('aria-expanded', 'false');
              }
            });
            item.classList.toggle('open', willOpen);
            link.setAttribute('aria-expanded', String(willOpen));
          } else {
            // On desktop, if the parent link is a category header (e.g., #support or javascript:void(0)), prevent jumping
            const href = link.getAttribute('href');
            if (href === '#' || href === 'javascript:void(0)' || href.startsWith('#')) {
              e.preventDefault();
            }
          }
        });
      }
    });

    // Close after selecting a real destination, including language links.
    navMenu.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link || window.innerWidth > 1024) return;
      const parentItem = link.closest('.nav-item');
      const isParentTrigger = link.classList.contains('nav-link') && parentItem && parentItem.querySelector('.dropdown-menu');
      if (!isParentTrigger) setMobileMenuState(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) setMobileMenuState(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        setMobileMenuState(false);
        mobileToggle.focus();
      }
    });
  }

  // 3. Consultation / Demo Booking Modal System
  const modalOverlay = document.getElementById('consultationModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const openModalBtns = document.querySelectorAll('.open-consultation-modal');
  // Improved modal opening with flexible targetType matching
  const openModal = (targetType = 'all') => {
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      const typeSelect = document.getElementById('consultationType');
      if (typeSelect && targetType !== 'all') {
        const lowerTarget = targetType.toLowerCase().trim();
        let matchedIndex = -1;
        for (let i = 0; i < typeSelect.options.length; i++) {
          const opt = typeSelect.options[i];
          const val = opt.value.toLowerCase();
          const txt = opt.text.toLowerCase();
          if (val === lowerTarget || txt === lowerTarget || val.includes(lowerTarget) || lowerTarget.includes(val) || txt.includes(lowerTarget)) {
            matchedIndex = i;
            break;
          }
        }
        if (matchedIndex !== -1) {
          typeSelect.selectedIndex = matchedIndex;
        }
      }
    }
  };


  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetType = btn.getAttribute('data-type') || 'all';
      if (modalOverlay) {
        e.preventDefault();
        openModal(targetType);
      } else {
        const href = btn.getAttribute('href');
        if (!href || href === '#' || href.startsWith('#consultation')) {
          e.preventDefault();
          const isEnglish = window.location.pathname.replace(/\\/g, '/').indexOf('/en/') !== -1;
          const contactUrl = isEnglish ? '/en/contact' : '/ko/contact';
          let query = '';
          if (targetType && targetType !== 'all') {
            query = '?type=' + encodeURIComponent(targetType);
          }
          window.location.href = contactUrl + query + '#inquiry-form';
        }
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
  // 4. Consultation Form Submission Handler (Netlify Forms Integration)
  const consultationForm = document.getElementById('consultationForm');
  if (consultationForm) {
    consultationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = consultationForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> 처리 중...';
      }

      const formData = new FormData(consultationForm);
      if (!formData.get('form-name')) {
        formData.append('form-name', 'consultation');
      }

      try {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        });

        if (response.ok) {
          const name = document.getElementById('clientName') ? document.getElementById('clientName').value : '고객';
          const isEn = window.location.pathname.indexOf('/en/') !== -1;
          if (isEn) {
            alert(`[Request Received]\n\nThank you, ${name}! Your consultation request has been successfully submitted to NovaCell.\nOur specialist will reach out to you shortly.`);
          } else {
            alert(`[상담 신청 완료]\n\n${name}님, 노바셀(NovaCell) 전문 상담 신청이 성공적으로 접수되었습니다.\n담당 전문가가 빠른 시일 내에 연락드리겠습니다.`);
          }
          consultationForm.reset();
          if (typeof closeModal === 'function') {
            closeModal();
          }
        } else {
          throw new Error('Server returned ' + response.status);
        }
      } catch (err) {
        console.error('Submission error:', err);
        alert('신청 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주시거나 고객지원(010-9726-7012)으로 문의해 주세요.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }

  // 4-1. Contact Page Form Submission Handler (ko/contact.html & en/contact.html)
  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactPageForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> 접수 중...';
      }

      const formData = new FormData(contactPageForm);
      if (!formData.get('form-name')) {
        formData.append('form-name', 'contact-page');
      }

      try {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        });

        if (response.ok) {
          const isEn = window.location.pathname.indexOf('/en/') !== -1;
          if (isEn) {
            alert('[Inquiry Received]\n\nThank you! Your message has been successfully submitted to NovaCell.\nWe will respond to your inquiry promptly.');
          } else {
            alert('[문의 접수 완료]\n\n문의사항이 정상적으로 접수되었습니다.\n담당자가 확인 후 신속히 답변드리겠습니다.');
          }
          contactPageForm.reset();
        } else {
          throw new Error('Server returned ' + response.status);
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        alert('문의 접수 중 통신 오류가 발생했습니다. 고객센터(010-9726-7012)로 직접 연락 주시면 감사하겠습니다.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }

  // 5. Newsletter Form Submission Handler (Netlify Forms Integration)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.value) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> 처리 중...';
      }

      const formData = new FormData(newsletterForm);
      if (!formData.get('form-name')) formData.append('form-name', 'newsletter');

      try {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        });
        if (!response.ok) throw new Error('Server returned ' + response.status);

        const isEn = window.location.pathname.indexOf('/en/') !== -1;
        alert(isEn
          ? `[Subscribed]\nNovaCell news and seminar updates will be sent to ${emailInput.value}.`
          : `[구독 완료]\n${emailInput.value} 주소로 노바셀 최신 세미나 및 뉴스레터를 발송해 드리겠습니다.`);
        newsletterForm.reset();
      } catch (err) {
        console.error('Newsletter submission error:', err);
        const isEn = window.location.pathname.indexOf('/en/') !== -1;
        alert(isEn
          ? 'The subscription could not be submitted. Please try again later.'
          : '구독 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }

  // 6. Smooth Scroll for Anchor Links (드롭다운 상위 메뉴 제외)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      // If this anchor is a parent dropdown menu trigger, do NOT scroll down
      if (this.closest('.nav-item') && this.closest('.nav-item').querySelector('.dropdown-menu') && this.classList.contains('nav-link')) {
        return;
      }

      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#' && document.querySelector(targetId)) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) setMobileMenuState(false);
      }
    });
  });
});

// 7. NovaCell Content & Source Protection Shield (F12, View-Source, Right-Click, Drag & Copy Block)
(function initNovaCellContentShield() {
  if (window.__NOVACELL_CONTENT_SHIELD__) return;
  window.__NOVACELL_CONTENT_SHIELD__ = true;

  function isEditableTarget(el) {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  }

  window.addEventListener('keydown', function (e) {
    const key = (e.key || '').toLowerCase();
    const code = e.keyCode || e.which;
    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (
      key === 'f12' ||
      code === 123 ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || code === 73 || code === 74 || code === 67)) ||
      (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u')) ||
      (ctrlOrCmd && !e.shiftKey && (key === 'u' || key === 's' || code === 85 || code === 83))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  window.addEventListener('contextmenu', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, true);

  window.addEventListener('dragstart', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, true);

  window.addEventListener('selectstart', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, true);

  window.addEventListener('copy', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, true);
})();