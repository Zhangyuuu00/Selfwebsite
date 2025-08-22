// 轮播图功能
class Carousel {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.startAutoPlay();
    }
    
    bindEvents() {
        // 上一张/下一张按钮
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // 指示器点击
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // 鼠标悬停时暂停自动播放
        const carousel = document.querySelector('.carousel');
        carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    goToSlide(index) {
        // 移除当前活动状态
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');
        
        // 设置新的活动状态
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// AI聊天功能
class AIChat {
    constructor() {
        this.overlay = document.getElementById('ai-chat-overlay');
        this.trigger = document.getElementById('ai-chat-trigger');
        this.closeBtn = document.getElementById('close-ai-chat');
        this.messagesContainer = document.getElementById('ai-chat-messages');
        this.input = document.getElementById('ai-chat-input');
        this.sendBtn = document.getElementById('ai-chat-send');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupResponses();
    }
    
    bindEvents() {
        this.trigger.addEventListener('click', (e) => {
            e.preventDefault();
            this.openChat();
        });
        
        this.closeBtn.addEventListener('click', () => this.closeChat());
        
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // 点击遮罩层关闭
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) {
                this.closeChat();
            }
        });
    }
    
    openChat() {
        this.overlay.classList.add('active');
        this.input.focus();
    }
    
    closeChat() {
        this.overlay.classList.remove('active');
    }
    
    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;
        
        // 添加用户消息
        this.addMessage(message, 'user');
        this.input.value = '';
        
        // 模拟AI回复
        setTimeout(() => {
            const response = this.getAIResponse(message);
            this.addMessage(response, 'ai');
        }, 1000);
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);
        
        // 滚动到底部
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    setupResponses() {
        this.responses = {
            '设计理念': '我们的设计理念是结合现代美学与功能性，创造既美观又实用的建筑空间。每个项目都注重可持续发展和用户体验。',
            '材料': '我们使用高品质的建筑材料，包括环保材料、智能玻璃、高性能混凝土等，确保建筑的耐久性和美观性。',
            '联系方式': '您可以通过以下方式联系我们：\n- 邮箱：contact@archstudio.com\n- 小红书：@Juli设计 (小红书号：608449008)\n- 微信：扫描页脚二维码',
            '工作流程': '我们的工作流程包括：\n1. 需求分析\n2. 概念设计\n3. 详细设计\n4. 施工图设计\n5. 施工监督\n6. 项目交付',
            '项目': '我们专注于商业建筑、文化建筑、住宅设计等领域。每个项目都经过精心设计，确保满足客户需求并符合行业标准。',
            '价格': '项目价格根据规模、复杂度和具体要求而定。我们提供免费初步咨询，详细报价会在了解具体需求后提供。'
        };
    }
    
    getAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // 关键词匹配
        for (const [key, response] of Object.entries(this.responses)) {
            if (lowerMessage.includes(key.toLowerCase())) {
                return response;
            }
        }
        
        // 默认回复
        return '感谢您的提问！我是AI助手，可以为您解答关于我们项目、设计理念、材料选择、工作流程等方面的问题。请告诉我您想了解什么？';
    }
}

// 微信二维码功能
class WeChatQR {
    constructor() {
        this.modal = document.getElementById('qr-modal');
        this.trigger = document.getElementById('wechat-icon');
        this.closeBtn = document.getElementById('qr-close');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        this.trigger.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal();
        });
        
        this.closeBtn.addEventListener('click', () => this.closeModal());
        
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
        
        // ESC键关闭
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }
    
    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 导航栏滚动效果
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // 滚动时改变导航栏样式
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                this.navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                this.navbar.style.background = 'rgba(255, 255, 255, 0.1)';
                this.navbar.style.boxShadow = 'none';
            }
        });
        
        // 平滑滚动到锚点
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
        
        // 更新活动导航链接
        window.addEventListener('scroll', () => {
            this.updateActiveNavLink();
        });
    }
    
    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// 作品集项目交互
class Portfolio {
    constructor() {
        this.workItems = document.querySelectorAll('.work-item');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        this.workItems.forEach(item => {
            item.addEventListener('click', () => {
                const title = item.querySelector('h3').textContent;
                this.showProjectDetails(title);
            });
        });
    }
    
    showProjectDetails(title) {
        // 这里可以添加项目详情页面的逻辑
        // 目前显示一个简单的提示
        alert(`查看项目详情：${title}\n\n这里可以跳转到项目的详细页面，展示更多设计细节、技术参数等信息。`);
    }
}

// 页面加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', () => {
    new Carousel();
    new AIChat();
    new WeChatQR();
    new Navigation();
    new Portfolio();
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// 平滑滚动到顶部功能
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 添加返回顶部按钮（可选）
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #007bff;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    button.addEventListener('click', scrollToTop);
}

// 初始化返回顶部按钮
document.addEventListener('DOMContentLoaded', addScrollToTopButton);
