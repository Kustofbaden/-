// Киберпанк прелоадер
class CyberPreloader {
    constructor() {
        this.progress = 0;
        this.init();
    }

    init() {
        this.animateProgress();
        this.simulateSystemBoot();
        this.matrixBackground();
    }

    animateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        const progressPercent = document.querySelector('.progress-percent');
        
        const interval = setInterval(() => {
            this.progress += Math.random() * 10;
            if (this.progress >= 100) {
                this.progress = 100;
                clearInterval(interval);
                setTimeout(() => this.completeLoading(), 1000);
            }
            
            if (progressFill) {
                progressFill.style.width = `${this.progress}%`;
                progressFill.setAttribute('data-progress', Math.floor(this.progress));
            }
            if (progressPercent) {
                progressPercent.textContent = `${Math.floor(this.progress)}%`;
            }
        }, 100);
    }

    simulateSystemBoot() {
        const commands = [
            { text: "Initializing KUSTOF_OS v3.0", delay: 500, status: "success" },
            { text: "Loading neural modules...", delay: 1000, status: "success" },
            { text: "Booting AI core processor...", delay: 1500, status: "loading" },
            { text: "Establishing quantum link...", delay: 2000, status: "success" },
            { text: "Ready to create digital solutions", delay: 2500, status: "complete" }
        ];

        const terminalBody = document.querySelector('.terminal-body');
        
        commands.forEach((command, index) => {
            setTimeout(() => {
                if (terminalBody) {
                    const commandLine = document.createElement('div');
                    commandLine.className = 'command-line';
                    
                    commandLine.innerHTML = `
                        <span class="prompt">></span>
                        <span class="command">${command.text}</span>
                        ${command.status !== 'complete' ? 
                            `<span class="status ${command.status}">${command.status.toUpperCase()}</span>` : 
                            '<span class="cursor">█</span>'
                        }
                    `;
                    
                    terminalBody.appendChild(commandLine);
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }
            }, command.delay);
        });
    }

    matrixBackground() {
        const matrixBg = document.querySelector('.matrix-bg');
        if (!matrixBg) return;

        const chars = '01アイウエオカキクケコサシスセソ';
        const columns = Math.floor(window.innerWidth / 20);
        
        for (let i = 0; i < columns; i++) {
            const column = document.createElement('div');
            column.style.cssText = `
                position: absolute;
                top: -100px;
                left: ${i * 20}px;
                width: 2px;
                color: #00ff41;
                font-family: 'Monaco', 'Consolas', monospace;
                font-size: 14px;
                animation: matrixFall ${3 + Math.random() * 5}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            
            let text = '';
            for (let j = 0; j < 30; j++) {
                text += chars[Math.floor(Math.random() * chars.length)] + '<br>';
            }
            column.innerHTML = text;
            
            matrixBg.appendChild(column);
        }

        // Добавляем стили для анимации
        const style = document.createElement('style');
        style.textContent = `
            @keyframes matrixFall {
                0% { transform: translateY(-100px); opacity: 0; }
                5% { opacity: 1; }
                95% { opacity: 1; }
                100% { transform: translateY(100vh); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    completeLoading() {
        const loader = document.querySelector('.cyber-loader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            
            setTimeout(() => {
                loader.remove();
                this.initMainAnimations();
            }, 500);
        }
    }

    initMainAnimations() {
        new TypewriterEffect();
        new CounterAnimation();
        new ScrollAnimations();
        new ThemeManager();
    }
}

// Эффект печатающего текста
class TypewriterEffect {
    constructor() {
        this.texts = [
            "чат-ботов 🤖",
            "веб-сайты 💻", 
            "автоматизацию ⚡",
            "digital-решения 🚀"
        ];
        this.currentIndex = 0;
        this.init();
    }

    init() {
        const codeComment = document.querySelector('.code-comment');
        if (codeComment) {
            this.animateCodeComment(codeComment);
        }
    }

    animateCodeComment(element) {
        const animateText = () => {
            const currentText = this.texts[this.currentIndex];
            let displayText = '';
            let charIndex = 0;

            const type = () => {
                if (charIndex < currentText.length) {
                    displayText += currentText.charAt(charIndex);
                    element.textContent = `# ${displayText}`;
                    charIndex++;
                    setTimeout(type, 100);
                } else {
                    setTimeout(() => {
                        this.deleteText(element, displayText, animateText);
                    }, 2000);
                }
            };

            type();
        };

        animateText();
    }

    deleteText(element, text, callback) {
        let displayText = text;
        
        const deleteChar = () => {
            if (displayText.length > 0) {
                displayText = displayText.slice(0, -1);
                element.textContent = `# ${displayText}`;
                setTimeout(deleteChar, 50);
            } else {
                this.currentIndex = (this.currentIndex + 1) % this.texts.length;
                setTimeout(callback, 500);
            }
        };

        deleteChar();
    }
}

// Анимация счетчиков
class CounterAnimation {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateNumbers();
                    this.observer.unobserve(entry.target);
                }
            });
        });

        this.init();
    }

    init() {
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            this.observer.observe(statsSection);
        }
    }

    animateNumbers() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
            }, 16);
        });
    }
}

// Анимации при скролле
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        this.setupNavbarScroll();
        this.setupScrollAnimations();
        this.setupSmoothScroll();
    }

    setupNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, this.observerOptions);

        // Анимируем карточки услуг
        document.querySelectorAll('.service-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });

        // Анимируем портфолио
        document.querySelectorAll('.portfolio-item').forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(item);
        });

        // Анимируем контактные методы
        document.querySelectorAll('.contact-method').forEach(method => {
            method.style.opacity = '0';
            method.style.transform = 'translateX(-30px)';
            method.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(method);
        });
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Менеджер темы
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupThemeToggle();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
                this.applyTheme(this.currentTheme);
            });
        }
    }
}

// Функции для форм и взаимодействий
function scrollToContact(serviceType = '') {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        if (serviceType) {
            setTimeout(() => {
                const projectType = document.getElementById('projectType');
                if (projectType) {
                    const option = Array.from(projectType.options).find(opt => 
                        opt.text.includes(serviceType)
                    );
                    if (option) {
                        projectType.value = option.value;
                    }
                }
            }, 500);
        }
    }
}

function sendTelegramMessage() {
    const text = `Привет! Хочу обсудить проект. Готов к сотрудничеству! 🚀`;
    const encodedText = encodeURIComponent(text);
    const telegramUrl = `https://t.me/Kustofbaden?text=${encodedText}`;
    window.open(telegramUrl, '_blank');
}

function openContactForm() {
    scrollToContact();
}

function openProject(projectId) {
    // Здесь можно добавить модальное окно с деталями проекта
    alert(`Открываем детали проекта: ${projectId}`);
}

// Обработка формы
document.addEventListener('DOMContentLoaded', () => {
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                contact: formData.get('contact'),
                type: formData.get('type'),
                message: formData.get('message') || 'Не указано'
            };

            if (!data.name || !data.contact) {
                showNotification('Пожалуйста, заполните все обязательные поля', 'error');
                return;
            }

            const projectTypeText = {
                'bot': 'Чат-бот для бизнеса',
                'website': 'Веб-сайт/лендинг', 
                'automation': 'Автоматизация',
                'other': 'Другое',
                '': 'Не указано'
            }[data.type];

            const text = `🚀 НОВАЯ ЗАЯВКА С САЙТА!\n\n` +
                        `👤 Имя: ${data.name}\n` +
                        `📞 Контакты: ${data.contact}\n` +
                        `🎯 Тип проекта: ${projectTypeText}\n` +
                        `💬 Сообщение: ${data.message}\n\n` +
                        `⏰ Время: ${new Date().toLocaleString()}\n` +
                        `🔗 Источник: Основная форма`;

            const encodedText = encodeURIComponent(text);
            const telegramUrl = `https://t.me/Kustofbaden?text=${encodedText}`;
            
            window.open(telegramUrl, '_blank');
            showNotification('Заявка отправлена! Свяжусь с вами в течение 15 минут ✅', 'success');
            this.reset();
        });
    }
});

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        ">
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    new CyberPreloader();
});

// Добавляем стили для уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(notificationStyles);