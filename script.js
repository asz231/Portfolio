document.addEventListener('DOMContentLoaded', () => {
    
    // Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Simple Parallax for Hero Background
    const heroBg = document.getElementById('hero-bg');
    window.addEventListener('scroll', () => {
        const offset = window.pageYOffset;
        heroBg.style.transform = `scale(1.1) translateY(${offset * 0.4}px)`;
    });

    // Form Submission Handling (Supabase Integration)
    const contactForm = document.getElementById('portfolio-contact');
    if (contactForm && typeof supabase !== 'undefined') {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            btn.innerText = 'جاري الإرسال...';
            btn.style.opacity = '0.7';

            try {
                const { error } = await supabase
                    .from('contacts')
                    .insert([{ name, email, message }]);

                if (error) throw error;

                // Success State
                btn.innerText = 'تم الإرسال بنجاح!';
                btn.style.background = '#00f2ff';
                btn.style.color = '#050505';
                contactForm.reset();

            } catch (err) {
                console.error('Error submitting form:', err);
                btn.innerText = 'خطأ في الإرسال!';
                btn.style.background = '#ff4b2b';
                btn.style.color = '#fff';
            } finally {
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '#fff';
                    btn.style.color = '#050505';
                    btn.style.opacity = '1';
                }, 3000);
            }
        });
    }

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

});
