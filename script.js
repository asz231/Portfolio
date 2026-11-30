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

    // Form Submission Handling (Email via Web3Forms)
    const contactForm = document.getElementById('portfolio-contact');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            btn.innerText = 'جاري الإرسال...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: '78d3d4b4-c7ad-43df-be98-15d1ba856654',
                        name,
                        email,
                        message,
                        subject: `طلب مشروع جديد من ${name}`,
                        from_name: 'AZ.ENGINEERING Portfolio'
                    })
                });

                const result = await response.json();
                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to send');
                }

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
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 3000);
            }
        });
    }

    // --- Mobile-First Navigation Menu Logic ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Smooth Scroll for Nav Links (and Close Mobile Menu)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (menuToggle && navLinks) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Project Case Studies Data (Arabic Copywriting) ---
    const projectsData = {
        fashion: {
            title: 'متجر أزياء إلكتروني راقٍ',
            image: 'fashion.png',
            overview: 'منصة تجارة إلكترونية فاخرة مصممة خصيصاً لعرض وتصنيف أحدث صيحات الموضة بأسلوب بصري جذاب. تركز المنصة على تقديم تجربة تسوق راقية تليق بالعلامات التجارية الفاخرة، مع تسهيل تصفح المنتجات وعملية الدفع بسلاسة مطلقة.',
            challenge: 'كان التحدي الأكبر يكمن في إيجاد توازن دقيق بين عرض مئات المنتجات بصور عالية الدقة والوضوح وبين الحفاظ على سرعة تحميل ممتازة للموقع وسلاسة الاستجابة للتنقل، وتفادي تشتيت المستخدم بعناصر واجهة مزدحمة.',
            solution: 'تم تطبيق فلسفة التصميم البسيط (Minimalism) واستخدام شبكة عرض مرنة وديناميكية (Flexible CSS Grid). تم تطوير نظام فلترة ذكي وسريع لتصنيف الملابس، مع تحسين ضغط وأداء الصور برمجياً وتأجيل تحميل الصور غير المرئية (Lazy Loading) لرفع سرعة الاستجابة.',
            role: 'مهندسة الواجهات الأمامية ومصممة تجربة المستخدم (UI/UX)',
            tech: ['HTML5/CSS3', 'JavaScript', 'Responsive Design', 'Performance Optimization'],
            liveLink: 'https://aya2008zahran-debug.github.io/Online-Fashion-Store/'
        },
        booking: {
            title: 'بوابة الحجوزات الطبية المتكاملة',
            image: 'booking.png',
            overview: 'نظام رقمي متكامل مصمم لإدارة وحجز المواعيد الطبية وتسهيل قنوات التواصل بين المرضى والعيادات الطبية، مما يسهم في رقمنة الرعاية الصحية وجعل الحجز تجربة مرنة وسريعة.',
            challenge: 'تسهيل رحلة المستخدم في اختيار التخصص الطبي، وتحديد الطبيب المناسب والموعد الملائم، لاسيما للفئات العمرية الأكبر سناً، مع ضمان عدم تداخل الحجوزات وحماية سرية البيانات الطبية الشخصية.',
            solution: 'تصميم واجهة مستخدم مبسطة تعتمد على مبدأ الخطوات التتابعية (Step-by-Step UI)، وتطوير تقويم تفاعلي يعرض المواعيد المتاحة للعيادات لحظة بلحظة. كما تم ربط البوابة ببنية برمجية آمنة تمنع الحجوزات المزدوجة وتضمن معالجة البيانات بسرعة فائقة.',
            role: 'تصميم وهندسة الأنظمة وتطوير الواجهات',
            tech: ['Vanilla JS', 'CSS Variables', 'Calender APIs', 'Security Best Practices'],
            liveLink: 'https://aya2008zahran-debug.github.io/Online-Booking-Portal/'
        },
        pm: {
            title: 'منصة إدارة المشاريع للمحترفين (SaaS)',
            image: 'pm.png',
            overview: 'أداة تنظيمية متطورة مصممة لمساعدة الفرق البرمجية والهندسية على التخطيط، والمتابعة، والتعاون الفعال في المشاريع المعقدة من خلال لوحة تحكم موحدة وإحصائيات مباشرة.',
            challenge: 'عرض كم هائل من البيانات الحيوية (مثل بطاقات المهام، والخطوط الزمنية للمشروع، ومؤشرات إنتاجية الأعضاء) بطريقة مرتبة ومفهومة بصرياً دون التسبب في إرهاق بصري للمستخدمين.',
            solution: 'تصميم لوحة معلومات تفاعلية تعتمد على بطاقات المهام القابلة للسحب والإفلات (Drag & Drop UI)، واستخدام رسوم بيانية نظيفة ومبسطة لتلخيص الأداء. تم اعتماد لوحة ألوان هادئة وداكنة مدروسة لزيادة التركيز وتقليل إجهاد العين أثناء العمل الطويل.',
            role: 'تصميم الواجهات (UI/UX) وهندسة الواجهة الأمامية',
            tech: ['HTML/CSS', 'JavaScript (ES6+)', 'Interactive Charts', 'Drag & Drop System'],
            liveLink: 'https://aya2008zahran-debug.github.io/Project-Management-Platform/'
        },
        edu: {
            title: 'منصة تعليم الأطفال التفاعلية',
            image: 'edu.png',
            overview: 'بيئة تعليمية رقمية مبتكرة وتفاعلية مخصصة للأطفال في المراحل العمرية المبكرة، تهدف إلى تقديم محتوى تعليمي مفيد من خلال الألعاب التفاعلية والأنشطة البصرية الغنية بالرسوم المتحركة.',
            challenge: 'جذب انتباه الطفل والمحافظة على تركيزه طوال الرحلة التعليمية، وبناء واجهة لا تتطلب القراءة المكثفة أو التعامل مع نصوص معقدة، مع توفير تجربة استخدام آمنة ومحفزة.',
            solution: 'تصميم واجهة مرحة نابضة بالحياة، خالية تماماً من التعقيدات النصية، وتعتمد على الرسوم التوضيحية والأيقونات الكبيرة والتأثيرات الصوتية التفاعلية لتعزيز الإجابات الصحيحة، مع توجيه الطفل بصرياً عبر عناصر واضحة يسهل فهمها تلقائياً.',
            role: 'التصميم والتطوير التفاعلي للطفل (Child UX)',
            tech: ['HTML5 Canvas', 'CSS Animations', 'Audio Synthesis', 'Interaction Design'],
            liveLink: 'https://aya2008zahran-debug.github.io/Educational-Platform-for-Children/'
        },
        social: {
            title: 'منصة Orbit للتواصل الاجتماعي المصغرة',
            image: 'social.png',
            overview: 'شبكة اجتماعية مصغرة ومبتكرة تتيح للمستخدمين بناء ملفاتهم الشخصية، ومشاركة المنشورات، والتفاعل الفوري، مصممة بهيكل هندسي مرن وتجربة مستخدم ذات طابع مستقبلي.',
            challenge: 'تقديم تجربة تغذية منشورات ديناميكية وسلسة، وتفاعل فوري فوري (الإعجابات والتعليقات والردود) دون الحاجة لإعادة تحميل الصفحة بالكامل، مع تصميم هوية فريدة للموقع.',
            solution: 'تطوير بنية برمجية تفاعلية تعتمد على تحديثات البيانات الفورية (Real-time updates)، وصياغة واجهة مبتكرة ومميزة مستوحاة من المدارات الفلكية لتجسيد الترابط الاجتماعي، مع تحسين سرعة الاستجابة لضمان سلاسة التصفح.',
            role: 'مطور واجهات ومصمم الهوية التقنية للمنصة',
            tech: ['JavaScript (Async/DOM)', 'CSS Grid & Flexbox', 'Real-time APIs', 'Animation Physics'],
            liveLink: 'https://aya2008zahran-debug.github.io/Mini-social-networking-site/'
        }
    };

    // --- Case Study Modal Functionality ---
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    
    // Modal Content Elements
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalOverview = document.getElementById('modal-overview');
    const modalChallenge = document.getElementById('modal-challenge');
    const modalSolution = document.getElementById('modal-solution');
    const modalRole = document.getElementById('modal-role');
    const modalTechTags = document.getElementById('modal-tech-tags');
    const modalLiveLink = document.getElementById('modal-live-link');

    // Function to Open Modal
    function openProjectModal(projectId) {
        const data = projectsData[projectId];
        if (!data || !modal) return;

        // Populate Content
        modalImg.src = data.image;
        modalImg.alt = data.title;
        modalTitle.innerText = data.title;
        modalOverview.innerText = data.overview;
        modalChallenge.innerText = data.challenge;
        modalSolution.innerText = data.solution;
        modalRole.innerText = data.role;
        modalLiveLink.href = data.liveLink;

        // Clear and Populate Tech Tags
        modalTechTags.innerHTML = '';
        data.tech.forEach(tagText => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'modal-tag';
            tagSpan.innerText = tagText;
            modalTechTags.appendChild(tagSpan);
        });

        // Show Modal & Disable Scroll
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Function to Close Modal
    function closeProjectModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Event Listeners for Project Cards
    document.querySelectorAll('.project-card[data-project-id]').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = card.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });

    // Event Listeners to Close Modal
    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeProjectModal);

    // Close Modal on ESC key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProjectModal();
        }
    });

});

