document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.style.background = "rgba(15, 23, 42, 0.98)";
                navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.5)";
                navbar.style.padding = "0.5rem 0";
                navbar.style.transition = "all 0.3s ease";
            } else {
                navbar.style.background = "rgba(15, 23, 42, 0.9)";
                navbar.style.boxShadow = "none";
                navbar.style.padding = "1rem 0";
            }
        });
    }

    // 2. Scroll Reveal Animations (Auto-apply to common elements)
    const elementsToReveal = document.querySelectorAll('.feature-card, .project-card, .testimonial-card, .stat-item, .section-title, .accordion, .hero-img');
    
    // Auto-add reveal class
    elementsToReveal.forEach((el, index) => {
        el.classList.add('reveal');
        // Add a slight staggered delay based on index within row if possible
        const delay = (index % 3) * 0.15;
        el.style.transitionDelay = `${delay}s`;
    });

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    elementsToReveal.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Number Counter Animation for Statistics
    const statCounters = document.querySelectorAll('.stat-item h3');
    let counted = false;

    // Set data targets based on existing text
    statCounters.forEach(counter => {
        let text = counter.innerText;
        if (text.includes('50K+')) counter.setAttribute('data-target', '50000');
        if (text.includes('1000+')) counter.setAttribute('data-target', '1000');
        if (text.includes('10K+')) counter.setAttribute('data-target', '10000');
        
        // Temporarily clear text if data-target is set to start animation from 0
        if (counter.hasAttribute('data-target')) {
            counter.innerText = '0';
        }
    });

    // Find the parent section to observe
    const statsSection = document.querySelector('.stat-item') ? document.querySelector('.stat-item').closest('.row') : null;

    if (statsSection) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    statCounters.forEach(counter => {
                        if (!counter.hasAttribute('data-target')) return;
                        
                        const target = +counter.getAttribute('data-target');
                        let count = 0;
                        const inc = target / 40; // Control speed (40 frames)
                        
                        const updateCount = () => {
                            count += inc;
                            if (count < target) {
                                if (target >= 10000) {
                                    counter.innerText = Math.ceil(count / 1000) + 'K+';
                                } else {
                                    counter.innerText = Math.ceil(count) + '+';
                                }
                                setTimeout(updateCount, 40);
                            } else {
                                if (target >= 10000) {
                                    counter.innerText = Math.floor(target / 1000) + 'K+';
                                } else {
                                    counter.innerText = target + '+';
                                }
                            }
                        };
                        updateCount();
                    });
                    counted = true;
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(statsSection);
    }
});
