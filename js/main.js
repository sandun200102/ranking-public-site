/**
 * Ranking.lk Standalone Public Site - Master JavaScript
 * Handles Mobile Menu, Carousel, Scroll Reveal, Leaderboard Filtering, FAQ Accordion, Mobile Image Slideshow
 */

document.addEventListener('DOMContentLoaded', function () {
    // --------------------------------------------------------------------------
    // 1. Mobile Navigation Toggle
    // --------------------------------------------------------------------------
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-icon-open');
    const closeIcon = document.getElementById('menu-icon-close');

    if (mobileBtn && mobileMenu) {
        let menuOpen = false;
        mobileBtn.addEventListener('click', function () {
            menuOpen = !menuOpen;
            mobileMenu.classList.toggle('hidden', !menuOpen);
            if (openIcon) openIcon.classList.toggle('hidden', menuOpen);
            if (closeIcon) closeIcon.classList.toggle('hidden', !menuOpen);
            mobileBtn.setAttribute('aria-expanded', menuOpen);
        });
    }

    // --------------------------------------------------------------------------
    // 2. Scroll Reveal Observer
    // --------------------------------------------------------------------------
    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    // --------------------------------------------------------------------------
    // 3. Hero Carousel Slider (If present on page)
    // --------------------------------------------------------------------------
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.indicator-dot');
    let currentSlideIdx = 0;
    let carouselTimer = null;

    function showSlide(idx) {
        if (!slides.length) return;
        slides.forEach((slide, i) => {
            slide.style.opacity = i === idx ? '1' : '0';
            slide.style.zIndex = i === idx ? '10' : '0';
        });
        dots.forEach((dot, i) => {
            if (i === idx) {
                dot.classList.remove('bg-white/40');
                dot.classList.add('bg-white');
            } else {
                dot.classList.remove('bg-white');
                dot.classList.add('bg-white/40');
            }
        });
        currentSlideIdx = idx;
    }

    function nextSlide() {
        if (!slides.length) return;
        let next = (currentSlideIdx + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        if (!slides.length) return;
        let prev = (currentSlideIdx - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    window.nextSlide = nextSlide;
    window.prevSlide = prevSlide;
    window.setSlide = function (idx) {
        showSlide(idx);
        resetTimer();
    };

    function startTimer() {
        if (slides.length > 1) {
            carouselTimer = setInterval(nextSlide, 7000);
        }
    }

    function resetTimer() {
        if (carouselTimer) clearInterval(carouselTimer);
        startTimer();
    }

    if (slides.length) {
        showSlide(0);
        startTimer();
    }

    // --------------------------------------------------------------------------
    // 4. FAQ Accordion
    // --------------------------------------------------------------------------
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = btn.closest('.faq-item');
            const content = item.querySelector('.faq-content');
            const plusIcon = btn.querySelector('.plus-icon');
            const minusIcon = btn.querySelector('.minus-icon');
            const iconBox = btn.querySelector('.faq-icon');
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            // Close all other items
            document.querySelectorAll('.faq-item').forEach(function (otherItem) {
                if (otherItem !== item) {
                    const otherBtn = otherItem.querySelector('.faq-trigger');
                    const otherContent = otherItem.querySelector('.faq-content');
                    const otherPlus = otherBtn.querySelector('.plus-icon');
                    const otherMinus = otherBtn.querySelector('.minus-icon');
                    const otherIconBox = otherBtn.querySelector('.faq-icon');

                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    if (otherContent) otherContent.classList.add('hidden');
                    if (otherPlus) otherPlus.classList.remove('hidden');
                    if (otherMinus) otherMinus.classList.add('hidden');
                    if (otherIconBox) otherIconBox.classList.remove('bg-indigo-600', 'text-white');
                    otherItem.classList.remove('border-indigo-300', 'shadow-md');
                }
            });

            // Toggle current item
            btn.setAttribute('aria-expanded', !isExpanded);
            content.classList.toggle('hidden', isExpanded);
            if (plusIcon) plusIcon.classList.toggle('hidden', !isExpanded);
            if (minusIcon) minusIcon.classList.toggle('hidden', isExpanded);
            if (iconBox) {
                iconBox.classList.toggle('bg-indigo-600', !isExpanded);
                iconBox.classList.toggle('text-white', !isExpanded);
            }
            item.classList.toggle('border-indigo-300', !isExpanded);
            item.classList.toggle('shadow-md', !isExpanded);
        });
    });

    // --------------------------------------------------------------------------
    // 5. Interactive Custom Dropdowns & Leaderboard Filter Simulation
    // --------------------------------------------------------------------------
    const customSelects = document.querySelectorAll('.custom-select-wrapper');

    customSelects.forEach((wrapper) => {
        const btn = wrapper.querySelector('.select-btn');
        const panel = wrapper.querySelector('.options-panel');
        const searchInput = wrapper.querySelector('.search-input');
        const label = wrapper.querySelector('.selected-label');
        const optionItems = wrapper.querySelectorAll('.option-item');

        if (!btn || !panel) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close other panels
            customSelects.forEach((other) => {
                if (other !== wrapper) {
                    const otherPanel = other.querySelector('.options-panel');
                    if (otherPanel) otherPanel.classList.add('hidden');
                }
            });
            panel.classList.toggle('hidden');
            if (!panel.classList.contains('hidden') && searchInput) {
                searchInput.focus();
            }
        });

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                optionItems.forEach((item) => {
                    const text = item.textContent.toLowerCase();
                    item.style.display = text.includes(term) ? 'block' : 'none';
                });
            });
        }

        optionItems.forEach((item) => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                if (label) label.textContent = item.textContent.trim();
                panel.classList.add('hidden');
                wrapper.setAttribute('data-selected-value', item.getAttribute('data-value') || '');
                filterLeaderboard();
            });
        });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.options-panel').forEach((p) => p.classList.add('hidden'));
    });

    // Filter table rows based on filters & global search input
    function filterLeaderboard() {
        const tableBody = document.getElementById('leaderboard-rows');
        const globalSearch = document.getElementById('leaderboard-search-input');
        if (!tableBody) return;

        const filterGrade = (document.getElementById('select-grade')?.getAttribute('data-selected-value') || '').toLowerCase();
        const filterSubject = (document.getElementById('select-subject')?.getAttribute('data-selected-value') || '').toLowerCase();
        const searchTerm = (globalSearch ? globalSearch.value : '').toLowerCase().trim();

        const rows = tableBody.querySelectorAll('tr.leaderboard-row');
        let visibleCount = 0;

        rows.forEach((row) => {
            const studentName = (row.getAttribute('data-name') || '').toLowerCase();
            const school = (row.getAttribute('data-school') || '').toLowerCase();
            const grade = (row.getAttribute('data-grade') || '').toLowerCase();
            const subject = (row.getAttribute('data-subject') || '').toLowerCase();

            let match = true;

            if (filterGrade && !grade.includes(filterGrade)) match = false;
            if (filterSubject && !subject.includes(filterSubject)) match = false;
            if (searchTerm && !studentName.includes(searchTerm) && !school.includes(searchTerm)) match = false;

            row.style.display = match ? '' : 'none';
            if (match) visibleCount++;
        });

        const emptyMsg = document.getElementById('leaderboard-empty');
        if (emptyMsg) {
            emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    const leaderboardSearchInput = document.getElementById('leaderboard-search-input');
    if (leaderboardSearchInput) {
        leaderboardSearchInput.addEventListener('input', filterLeaderboard);
    }

    // --------------------------------------------------------------------------
    // 6. Mobile Image Slideshow (Section 2 - "Small Learners, Big Futures")
    // Cross-fades between images inside #mobile-img-slider, mobile view only.
    // --------------------------------------------------------------------------
    const mobileSlider = document.getElementById('mobile-img-slider');
    if (mobileSlider) {
        const mobileSlides = mobileSlider.querySelectorAll('.mobile-slide-img');
        if (mobileSlides.length > 1) {
            let mobileCurrentIdx = 0;
            setInterval(function () {
                mobileSlides[mobileCurrentIdx].classList.remove('active');
                mobileCurrentIdx = (mobileCurrentIdx + 1) % mobileSlides.length;
                mobileSlides[mobileCurrentIdx].classList.add('active');
            }, 3000); // swap every 3s — adjust as needed
        }
    }


    // --------------------------------------------------------------------------
// 7. Fixed Top Bar Group — collapsing utility bar + spacer sync + shadow
// --------------------------------------------------------------------------
const topBarGroup = document.getElementById('top-bar-group');
const topBarSpacer = document.getElementById('top-bar-spacer');
const utilityBar = document.getElementById('utility-bar');
const mainHeader = document.getElementById('main-header');

function syncTopBarSpacer() {
    if (topBarGroup && topBarSpacer) {
        topBarSpacer.style.height = topBarGroup.offsetHeight + 'px';
    }
}

function handleTopBarScroll() {
    const scrolled = window.scrollY > 10;

    if (utilityBar) {
        utilityBar.classList.toggle('collapsed', scrolled);
    }
    if (mainHeader) {
        mainHeader.classList.toggle('shadow-md', scrolled);
        mainHeader.classList.toggle('shadow-sm', !scrolled);
    }

    // Spacer height changes as the utility bar collapses/expands;
    // sync after the transition finishes for a smooth, jump-free result.
    syncTopBarSpacer();
}

if (topBarGroup && topBarSpacer) {
    syncTopBarSpacer();
    window.addEventListener('resize', syncTopBarSpacer);

    // Mobile menu opening/closing also changes the group's height
    const mobileMenuEl = document.getElementById('mobile-menu');
    if (mobileMenuEl) {
        const menuObserver = new MutationObserver(syncTopBarSpacer);
        menuObserver.observe(mobileMenuEl, { attributes: true, attributeFilter: ['class'] });
    }

    // Keep spacer height accurate as the utility bar's max-height transitions
    if (utilityBar) {
        utilityBar.addEventListener('transitionend', syncTopBarSpacer);
    }
}

window.addEventListener('scroll', handleTopBarScroll, { passive: true });
handleTopBarScroll(); // set initial state on page load
});