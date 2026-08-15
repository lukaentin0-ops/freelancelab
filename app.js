// FreelanceLab JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const dashboardLink = document.getElementById('dashboard-link');
    const modulesLink = document.getElementById('modules-link');
    const portfolioLink = document.getElementById('portfolio-link');
    const settingsLink = document.getElementById('settings-link');
    
    const dashboardSection = document.getElementById('dashboard');
    const modulesSection = document.getElementById('modules');
    const portfolioSection = document.getElementById('portfolio');
    const settingsSection = document.getElementById('settings');
    
    // Show dashboard by default
    showSection(dashboardSection);
    
    // Navigation click handlers
    dashboardLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(dashboardSection);
        setActiveLink(dashboardLink);
    });
    
    modulesLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(modulesSection);
        setActiveLink(modulesLink);
        loadModules();
    });
    
    portfolioLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(portfolioSection);
        setActiveLink(portfolioLink);
        loadPortfolio();
    });
    
    settingsLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(settingsSection);
        setActiveLink(settingsLink);
    });
    
    function showSection(section) {
        // Hide all sections
        document.querySelectorAll('main section').forEach(sec => {
            sec.classList.add('hidden');
        });
        // Show selected section
        section.classList.remove('hidden');
    }
    
    function setActiveLink(activeLink) {
        // Remove active class from all links
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.remove('active');
        });
        // Add active class to clicked link
        activeLink.classList.add('active');
    }
    
    // Load modules data
    function loadModules() {
        const moduleList = document.getElementById('module-list');
        
        // Sample modules data - in a real app, this would come from an API or data file
        const modules = [
            {
                id: 1,
                title: 'Microsoft Word / Google Docs',
                description: 'Learn to create professional documents, format text, use styles, tables, and more.',
                icon: '📄',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 2,
                title: 'Microsoft Excel / Google Sheets',
                description: 'Master spreadsheets from basics to advanced formulas, pivot tables, and data analysis.',
                icon: '📊',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 3,
                title: 'Basic Bookkeeping',
                description: 'Learn fundamental bookkeeping concepts for administrative support.',
                icon: '💰',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 4,
                title: 'Virtual Assistant Skills',
                description: 'Develop essential VA skills including email, calendar, and task management.',
                icon: '🧑‍💼',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 5,
                title: 'Professional Communication',
                description: 'Learn to write professional client emails, proposals, and business communications.',
                icon: '✉️',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 6,
                title: 'Business Administration',
                description: 'Understand quotes, invoices, purchase orders, and business documentation.',
                icon: '🏢',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 7,
                title: 'AI for Business',
                description: 'Learn how to use AI as a freelancer for research, drafting, and analysis.',
                icon: '🤖',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 8,
                title: 'AI Automation',
                description: 'Beginner-level workflow automation using tools like Zapier and Make.',
                icon: '⚙️',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 9,
                title: 'Data Analysis',
                description: 'Learn data cleaning, analysis, visualization, and business insights.',
                icon: '📈',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 10,
                title: 'Python for Freelancing',
                description: 'Practical Python skills for data handling, automation, and file processing.',
                icon: '🐍',
                progress: 0,
                status: 'Not Started'
            },
            {
                id: 11,
                title: 'Basic Website/Technical Support',
                description: 'Learn HTML, CSS, JavaScript, WordPress, and basic troubleshooting.',
                icon: '🌐',
                progress: 0,
                status: 'Coming Soon'
            },
            {
                id: 12,
                title: 'Freelancing Itself',
                description: 'Learn how to find clients, set prices, manage projects, and operate as a freelancer.',
                icon: '💼',
                progress: 0,
                status: 'Not Started'
            }
        ];
        
        moduleList.innerHTML = '';
        
        modules.forEach(module => {
            const moduleCard = document.createElement('div');
            moduleCard.className = 'module-card';
            moduleCard.innerHTML = `
                <div class="module-header">
                    <h3>${module.icon} ${module.title}</h3>
                </div>
                <div class="module-content">
                    <p class="module-description">${module.description}</p>
                    <div class="module-status">
                        <span>${module.status}</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${module.progress}%"></div>
                    </div>
                </div>
            `;
            moduleList.appendChild(moduleCard);
        });
    }
    
    // Load portfolio data
    function loadPortfolio() {
        const portfolioItems = document.getElementById('portfolio-items');
        
        // Sample portfolio data
        const portfolio = [
            {
                title: 'Excel Business Dashboard',
                description: 'Interactive dashboard for tracking business metrics',
                tags: ['Excel', 'Data Analysis', 'Dashboard'],
                status: 'Not Started'
            },
            {
                title: 'Small Business Expense Tracker',
                description: 'Complete expense tracking system for small businesses',
                tags: ['Excel', 'Bookkeeping', 'Tracking'],
                status: 'Not Started'
            },
            {
                title: 'Business Research Report',
                description: 'Professional research report with analysis and recommendations',
                tags: ['Research', 'Report Writing', 'Analysis'],
                status: 'Not Started'
            },
            {
                title: 'AI Business Workflow',
                description: 'Automated workflow using AI for business processes',
                tags: ['AI', 'Automation', 'Workflow'],
                status: 'Coming Soon'
            },
            {
                title: 'Data Analysis Project',
                description: 'Complete data analysis project from cleaning to insights',
                tags: ['Data Analysis', 'Visualization', 'Statistics'],
                status: 'Coming Soon'
            }
        ];
        
        portfolioItems.innerHTML = '';
        
        portfolio.forEach(item => {
            const portfolioCard = document.createElement('div');
            portfolioCard.className = 'portfolio-card';
            portfolioCard.innerHTML = `
                <div class="portfolio-image">
                    <div>${item.tags[0]}</div>
                </div>
                <div class="portfolio-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="portfolio-tags">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <p><small>Status: ${item.status}</small></p>
                </div>
            `;
            portfolioItems.appendChild(portfolioCard);
        });
    }
    
    // Load dashboard data (progress overview)
    function loadDashboard() {
        const progressOverview = document.getElementById('progress-overview');
        
        // Sample skill data
        const skills = [
            { name: 'Word / Google Docs', level: 'Beginner', progress: 10 },
            { name: 'Excel / Google Sheets', level: 'Foundation', progress: 25 },
            { name: 'Bookkeeping', level: 'Beginner', progress: 5 },
            { name: 'VA Skills', level: 'Foundation', progress: 15 },
            { name: 'Communication', level: 'Intermediate', progress: 30 },
            { name: 'AI Foundation', level: 'Foundation', progress: 20 },
            { name: 'Data Analysis', level: 'Beginner', progress: 8 },
            { name: 'Python', level: 'Beginner', progress: 5 }
        ];
        
        progressOverview.innerHTML = '';
        
        skills.forEach(skill => {
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-card';
            skillCard.innerHTML = `
                <h3>${skill.name}</h3>
                <p>Level: ${skill.level}</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${skill.progress}%"></div>
                </div>
                <small>${skill.progress}% Complete</small>
            `;
            progressOverview.appendChild(skillCard);
        });
    }
    
    // Initialize dashboard on load
    loadDashboard();
    
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then((registration) => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                })
                .catch((error) => {
                    console.log('ServiceWorker registration failed: ', error);
                });
        });
    }
    
    // Add active class styling (since we can't modify CSS easily in this context)
    const style = document.createElement('style');
    style.textContent = `
        nav a.active {
            opacity: 1 !important;
            border-bottom: 2px solid white;
        }
        
        .skill-card h3 {
            margin-top: 0;
            color: #2c3e50;
        }
        
        .module-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .portfolio-card:hover {
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);
});