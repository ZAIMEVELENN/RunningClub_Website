const postsData = [
    {
        id: "post-01",
        caption: "DAWN BREAKTHROUGH & 10K TEMPO",
        description: "Weekly dawn pacing across the city bridge. New personal records set by 14 of our regular runners. Remember: you are not competing against the crowd; you are running to outpace who you were yesterday.",
        date: "WEDNESDAY MORNING",
        image: ""
    },
    {
        id: "post-02",
        caption: "NIGHT PACERS & HARBOR RUN",
        description: "Under the stars with 45 dedicated runners. Cold winds couldn't slow down the energy. A steady 4:45/km group held strong across the coastal route. Hydration and electrolytes were provided at the 5km milestone.",
        date: "FRIDAY NIGHT",
        image: ""
    },
    {
        id: "post-03",
        caption: "HILL INTERVALS & ELEVATION GAIN",
        description: "Leg day in disguise. Conquering the 8% incline repeats to build mental toughness and cadence stamina. Dedication isn't tested when running is easy; it's proven when the hill keeps climbing.",
        date: "SUNDAY MORNING",
        image: ""
    },
    {
        id: "post-04",
        caption: "BEGINNER 5K FIRST FINISHERS",
        description: "Huge congratulations to the 8 new runners who completed their very first continuous 5km today! No ego, no pressure, just one foot in front of the other. The community continues to grow.",
        date: "TUESDAY EVENING",
        image: ""
    }
];

function renderPostsFeed() {
    const feedContainer = document.getElementById('postFeedList');
    if (!feedContainer) return;

    feedContainer.innerHTML = '';

    postsData.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card-layout';
        postCard.setAttribute('data-post-id', post.id);

        const imageContent = post.image
            ? `<div class="post-image-box" style="background-image: url('${post.image}');">
                 <span class="post-date-badge">${post.date}</span>
               </div>`
            : `<div class="post-image-box">
                 <span class="post-date-badge">${post.date}</span>
                 <svg class="post-image-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                     <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                     <circle cx="8.5" cy="8.5" r="1.5"></circle>
                     <polyline points="21 15 16 10 5 21"></polyline>
                 </svg>
                 <span class="post-image-placeholder-label">PHOTO ARCHIVE</span>
               </div>`;

        postCard.innerHTML = `
            ${imageContent}
            <div class="post-details-panel">
                <div class="post-caption-box">
                    <div class="post-caption-title">${post.caption}</div>
                </div>
                <div class="post-description-box">
                    <div class="post-description-title">DESCRIPTION</div>
                    <p class="post-description-text">${post.description}</p>
                </div>
            </div>
        `;

        feedContainer.appendChild(postCard);
    });
}

function showNotification(message) {
    const toast = document.getElementById('toastMessage');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {

    renderPostsFeed();

    const postPageSection = document.getElementById('postPageSection');
    const postContentContainer = document.getElementById('postContentContainer');
    const animatedDividerLine = document.getElementById('animatedDividerLine');
    const leftRailTicks = document.getElementById('leftRailTicks');
    const rightRailTicks = document.getElementById('rightRailTicks');
    const leftScrollThumb = document.getElementById('leftScrollThumb');
    const rightScrollThumb = document.getElementById('rightScrollThumb');
    let hasPlayedPostAnimation = false;

    function populateRailTicks() {
        const tickCount = 42;
        if (leftRailTicks && leftRailTicks.children.length === 0) {
            for (let i = 0; i < tickCount; i++) {
                const tick = document.createElement('div');
                tick.className = 'post-rail-tick';
                if (i % 5 === 0) tick.style.width = '24px';
                leftRailTicks.appendChild(tick);
            }
        }
        if (rightRailTicks && rightRailTicks.children.length === 0) {
            for (let i = 0; i < tickCount; i++) {
                const tick = document.createElement('div');
                tick.className = 'post-rail-tick';
                if (i % 5 === 0) tick.style.width = '24px';
                rightRailTicks.appendChild(tick);
            }
        }
    }
    populateRailTicks();

    function updateScrollIndicator() {
        if (!postPageSection || !leftScrollThumb || !rightScrollThumb) return;

        const postPageView = document.getElementById('page-post');
        if (!postPageView || !postPageView.classList.contains('active-page')) {
            if (leftRailTicks && rightRailTicks) {
                document.getElementById('leftScrollRail')?.style.setProperty('display', 'none');
                document.getElementById('rightScrollRail')?.style.setProperty('display', 'none');
            }
            return;
        } else {
            document.getElementById('leftScrollRail')?.style.setProperty('display', 'flex');
            document.getElementById('rightScrollRail')?.style.setProperty('display', 'flex');
        }

        const rect = postPageSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const startOffset = 90;
        const totalScrollableDistance = postPageSection.offsetHeight - (windowHeight - startOffset);

        let progress = 0;
        if (totalScrollableDistance > 0) {
            const currentScrolled = -rect.top + startOffset;
            progress = Math.min(Math.max(currentScrolled / totalScrollableDistance, 0), 1);
        }

        const railElement = document.getElementById('leftScrollRail');
        const railHeight = railElement ? railElement.clientHeight : (windowHeight - 114);
        const thumbHeight = leftScrollThumb.offsetHeight || 38;
        const maxThumbTravel = Math.max(railHeight - thumbHeight, 0);

        const thumbY = progress * maxThumbTravel;

        leftScrollThumb.style.transform = `translateY(${thumbY}px)`;
        rightScrollThumb.style.transform = `translateY(${thumbY}px)`;
    }

    window.addEventListener('scroll', updateScrollIndicator, { passive: true });

    function playPostOpeningAnimation() {
        if (!postPageSection || !postContentContainer) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            postPageSection.classList.remove('animating');
            postPageSection.classList.add('animation-complete');
            hasPlayedPostAnimation = true;
            return;
        }

        postPageSection.classList.remove('animation-complete', 'animating');

        const travelDistance = postContentContainer.offsetHeight || 580;
        document.documentElement.style.setProperty('--line-travel-distance', `${travelDistance}px`);

        void postPageSection.offsetWidth;

        postPageSection.classList.add('animating');
        hasPlayedPostAnimation = true;

        const totalDurationMs = (0.7 + 1.1) * 1000 + 50;
        setTimeout(() => {
            if (postPageSection.classList.contains('animating')) {
                postPageSection.classList.remove('animating');
                postPageSection.classList.add('animation-complete');
            }
        }, totalDurationMs);
    }

    const navTabItems = document.querySelectorAll('.nav-tab-item');
    const pageViews = document.querySelectorAll('.page-view');
    const brandLogo = document.querySelector('[data-navigate="home"]');

    function navigateToPage(targetPageId) {

        navTabItems.forEach(tab => {
            if (tab.dataset.tab === targetPageId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        pageViews.forEach(view => {
            view.classList.remove('active-page');
        });

        const targetView = document.getElementById(`page-${targetPageId}`);
        if (targetView) {
            targetView.classList.add('active-page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        if (targetPageId === 'post' && !hasPlayedPostAnimation) {
            playPostOpeningAnimation();
        }
    }

    navTabItems.forEach(tab => {
        tab.addEventListener('click', () => {
            const pageId = tab.dataset.tab;
            navigateToPage(pageId);
        });
    });

    if (brandLogo) {
        brandLogo.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('home');
        });
    }

    const subTabButtons = document.querySelectorAll('.sub-tab-btn');
    subTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            subTabButtons.forEach(b => b.classList.remove('active-subtab'));
            btn.classList.add('active-subtab');

            const tabName = btn.textContent.trim();
            showNotification(`Switched tab to: ${tabName}`);
        });
    });

    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(questionEl => {
        questionEl.addEventListener('click', () => {
            const currentItem = questionEl.parentElement;
            const wasActive = currentItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!wasActive) {
                currentItem.classList.add('active');
            }
        });
    });

    document.getElementById('loginBtn')?.addEventListener('click', () => {
        showNotification('🔐 Login modal triggered (Localhost trial mode)');
    });

    document.getElementById('signupBtn')?.addEventListener('click', () => {
        showNotification('✨ Sign Up flow triggered (Localhost trial mode)');
    });

    document.getElementById('profileBtn')?.addEventListener('click', () => {
        showNotification('👤 Runner profile drawer opened');
    });

    document.getElementById('viewRouteBtn')?.addEventListener('click', () => {
        showNotification('📍 Route coordinates exported for Strava');
    });

    const pictureBox = document.getElementById('pictureBox');
    if (pictureBox) {
        pictureBox.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        pictureBox.style.backgroundImage = `url('${event.target.result}')`;
                        pictureBox.style.backgroundSize = 'cover';
                        pictureBox.style.backgroundPosition = 'center';
                        pictureBox.style.border = '2px solid var(--primary-orange)';

                        const notice = pictureBox.querySelector('.picture-notice');
                        if (notice) {
                            notice.innerHTML = `✅ <strong>Custom image loaded:</strong> ${file.name}`;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            };
            fileInput.click();
        });
    }

    window.addEventListener('resize', () => {
        if (postContentContainer) {
            const travelDistance = postContentContainer.offsetHeight || 580;
            document.documentElement.style.setProperty('--line-travel-distance', `${travelDistance}px`);
        }
    });
});
