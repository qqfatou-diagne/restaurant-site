/**
 * SWEET HOME — Script JavaScript Principal
 * =========================================
 * 1. Menu hamburger responsive
 * 2. Header scroll effect + scroll-spy
 * 3. Bouton retour en haut
 * 4. Galerie photos + Lightbox avec navigation
 * 5. Filtres de galerie
 * 6. Contrôles vidéo (lecture, pause, son, plein écran)
 * 7. Validation formulaire de contact
 * 8. Animations au défilement (Reveal)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       1. MENU HAMBURGER
       ========================================================= */
    const hamburger  = document.getElementById('hamburger');
    const navWrapper = document.getElementById('nav-wrapper');
    const navLinks   = document.querySelectorAll('.nav-link, .nav-mobile-cta');

    const openMenu  = () => {
        hamburger.classList.add('active');
        navWrapper.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };
    const closeMenu = () => {
        hamburger.classList.remove('active');
        navWrapper.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };
    const toggleMenu = () => {
        hamburger.classList.contains('active') ? closeMenu() : openMenu();
    };

    if (hamburger && navWrapper) {
        hamburger.addEventListener('click', e => { e.stopPropagation(); toggleMenu(); });
        navLinks.forEach(l => l.addEventListener('click', closeMenu));
        document.addEventListener('click', e => {
            if (!navWrapper.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    }

    /* =========================================================
       2. HEADER SCROLL + SCROLL SPY
       ========================================================= */
    const header  = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        // Header style au défilement
        if (header) {
            header.classList.toggle('scrolled', y > 60);
        }

        // Scroll Spy : lien actif dans la nav
        sections.forEach(sec => {
            const top    = sec.offsetTop - 100;
            const bottom = top + sec.offsetHeight;
            const link   = document.querySelector(`.nav-link[href="#${sec.id}"]`);
            if (link) link.classList.toggle('active', y >= top && y < bottom);
        });
    }, { passive: true });

    /* =========================================================
       3. BOUTON RETOUR EN HAUT
       ========================================================= */
    const backBtn = document.getElementById('back-to-top');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            backBtn.classList.toggle('visible', window.scrollY > 450);
        }, { passive: true });
        backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    /* =========================================================
       4. GALERIE PHOTOS & LIGHTBOX
       ========================================================= */
    const lightbox    = document.getElementById('lightbox');
    const lbImg       = document.getElementById('lightbox-img');
    const lbCaption   = document.getElementById('lightbox-caption');
    const lbClose     = document.getElementById('lightbox-close');
    const lbBackdrop  = document.getElementById('lightbox-backdrop');
    const lbPrev      = document.getElementById('lightbox-prev');
    const lbNext      = document.getElementById('lightbox-next');

    let galleryImages = []; // {src, caption}
    let currentIndex  = 0;

    const buildGalleryList = () => {
        galleryImages = [];
        document.querySelectorAll('.zoom-btn').forEach(btn => {
            galleryImages.push({
                src:     btn.getAttribute('data-src'),
                caption: btn.getAttribute('data-caption') || 'Réalisation SWEET HOME'
            });
        });
    };

    const showLightbox = (index) => {
        currentIndex = Math.max(0, Math.min(index, galleryImages.length - 1));
        const item = galleryImages[currentIndex];
        lbImg.src             = item.src;
        lbImg.alt             = item.caption;
        lbCaption.textContent = item.caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const hideLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { lbImg.src = ''; }, 300);
    };

    if (lightbox) {
        buildGalleryList();

        document.querySelectorAll('.zoom-btn').forEach((btn, idx) => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                buildGalleryList(); // Reconstruire en cas de filtre
                showLightbox(idx);
            });
        });

        lbClose   && lbClose.addEventListener('click', hideLightbox);
        lbBackdrop && lbBackdrop.addEventListener('click', hideLightbox);
        lbPrev    && lbPrev.addEventListener('click', () => showLightbox(currentIndex - 1));
        lbNext    && lbNext.addEventListener('click', () => showLightbox(currentIndex + 1));

        document.addEventListener('keydown', e => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape')      hideLightbox();
            if (e.key === 'ArrowLeft')   showLightbox(currentIndex - 1);
            if (e.key === 'ArrowRight')  showLightbox(currentIndex + 1);
        });
    }

    /* =========================================================
       5. FILTRES DE GALERIE
       ========================================================= */
    const filterBtns  = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const cat = item.getAttribute('data-category');
                const show = filter === 'all' || cat === filter;

                item.style.transition = 'opacity 0.3s, transform 0.3s';
                if (show) {
                    item.style.display   = '';
                    item.style.opacity   = '0';
                    item.style.transform = 'scale(0.95)';
                    requestAnimationFrame(() => {
                        item.style.opacity   = '1';
                        item.style.transform = 'scale(1)';
                    });
                } else {
                    item.style.opacity   = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* =========================================================
       6. CONTRÔLES VIDÉO
       ========================================================= */
    document.querySelectorAll('.video-card').forEach(card => {
        const video    = card.querySelector('.site-video');
        const wrapper  = card.querySelector('.video-wrapper');
        const overlay  = card.querySelector('.video-play-overlay');
        const playBtn  = card.querySelector('.vc-play-pause');
        const muteBtn  = card.querySelector('.vc-mute');
        const fsBtn    = card.querySelector('.vc-fullscreen');

        if (!video) return;

        // Icônes de mise à jour
        const updatePlayIcon = () => {
            const icon = playBtn ? playBtn.querySelector('i') : null;
            if (!icon) return;
            icon.className = video.paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
            wrapper.classList.toggle('playing', !video.paused);
        };

        const updateMuteIcon = () => {
            const icon = muteBtn ? muteBtn.querySelector('i') : null;
            if (!icon) return;
            icon.className = video.muted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
        };

        // Lecture / Pause
        const togglePlay = () => {
            if (video.paused) {
                // Mettre en pause toutes les autres vidéos
                document.querySelectorAll('.site-video').forEach(v => {
                    if (v !== video && !v.paused) v.pause();
                });
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        // Clic sur la vidéo ou le bouton lecture
        video.addEventListener('click', togglePlay);
        overlay && overlay.addEventListener('click', togglePlay);
        playBtn && playBtn.addEventListener('click', e => { e.stopPropagation(); togglePlay(); });

        video.addEventListener('play',  updatePlayIcon);
        video.addEventListener('pause', updatePlayIcon);
        video.addEventListener('ended', () => {
            updatePlayIcon();
            wrapper.classList.remove('playing');
        });

        // Son
        muteBtn && muteBtn.addEventListener('click', e => {
            e.stopPropagation();
            video.muted = !video.muted;
            updateMuteIcon();
        });

        // Plein écran
        fsBtn && fsBtn.addEventListener('click', e => {
            e.stopPropagation();
            if (video.requestFullscreen)            video.requestFullscreen();
            else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
            else if (video.mozRequestFullScreen)    video.mozRequestFullScreen();
        });

        // Init
        updatePlayIcon();
        updateMuteIcon();
    });

    /* =========================================================
       7. VALIDATION FORMULAIRE DE CONTACT
       ========================================================= */
    const form     = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (form) {
        const getVal = id => document.getElementById(id)?.value.trim() || '';
        const setErr = (id, msg) => {
            const el = document.getElementById(id);
            if (el) el.textContent = msg;
        };
        const clearErrs = () => {
            ['err-prenom','err-nom','err-tel','err-email','err-msg'].forEach(id => setErr(id, ''));
            if (feedback) { feedback.className = 'form-feedback'; feedback.textContent = ''; }
        };

        const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const TEL_RX   = /^[\d\s+\-().]{8,18}$/;

        form.addEventListener('submit', e => {
            e.preventDefault();
            clearErrs();

            let ok = true;

            if (getVal('f-prenom').length < 2) {
                setErr('err-prenom', 'Veuillez saisir votre prénom (min 2 caractères).');
                ok = false;
            }
            if (getVal('f-nom').length < 2) {
                setErr('err-nom', 'Veuillez saisir votre nom (min 2 caractères).');
                ok = false;
            }
            if (!TEL_RX.test(getVal('f-tel'))) {
                setErr('err-tel', 'Numéro de téléphone invalide.');
                ok = false;
            }
            if (!EMAIL_RX.test(getVal('f-email'))) {
                setErr('err-email', 'Adresse email invalide.');
                ok = false;
            }
            if (getVal('f-msg').length < 10) {
                setErr('err-msg', 'Veuillez décrire votre projet (min 10 caractères).');
                ok = false;
            }

            if (!ok) {
                if (feedback) {
                    feedback.className = 'form-feedback error';
                    feedback.textContent = 'Corrigez les erreurs indiquées ci-dessus.';
                }
                return;
            }

            // Simulation d'envoi
            const submitBtn = document.getElementById('btn-submit');
            if (submitBtn) {
                const orig = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours…';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = orig;
                    submitBtn.disabled = false;

                    if (feedback) {
                        feedback.className = 'form-feedback success';
                        feedback.innerHTML = `<strong>Merci ${getVal('f-prenom')} !</strong> Votre demande a bien été reçue. Notre équipe SWEET HOME vous contactera sous 24h.`;
                    }

                    // Optionnel : proposition WhatsApp
                    const prenom  = getVal('f-prenom');
                    const service = document.getElementById('f-service')?.value || '';
                    const msg     = `Bonjour SWEET HOME, je m'appelle ${prenom}. Je souhaite un devis pour : "${service}". Merci !`;
                    const goWa = confirm('Votre demande est enregistrée ! Souhaitez-vous aussi envoyer votre demande via WhatsApp pour un traitement prioritaire ?');
                    // ✏️ Remplacez 221778476657 par votre vrai numéro WhatsApp
                    if (goWa) window.open(`https://wa.me/221778476657?text=${encodeURIComponent(msg)}`, '_blank');

                    form.reset();
                }, 1200);
            }
        });
    }

    /* =========================================================
       8. ANIMATIONS AU DÉFILEMENT (REVEAL)
       ========================================================= */
    // Ajout automatique de la classe reveal sur les éléments
    const revealTargets = document.querySelectorAll(
        '.service-card, .gallery-item, .video-card, .why-card, .about-feat-item, .stat-item, .contact-detail'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach(el => observer.observe(el));

    /* =========================================================
       FIN
       ========================================================= */
    console.log('✅ SWEET HOME — Site initialisé avec succès !');
});

