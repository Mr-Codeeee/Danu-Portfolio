// Load portfolio data from localStorage or config.json
async function loadPortfolioData() {
    let data = null;
    
    // Try to load from localStorage first (admin-edited data)
    const savedData = localStorage.getItem('portfolio_data');
    if (savedData) {
        try {
            data = JSON.parse(savedData);
        } catch (e) {
            console.error('Error parsing saved data:', e);
        }
    }
    
    // If no saved data, load from config.json
    if (!data) {
        try {
            const response = await fetch('config.json');
            if (response.ok) {
                data = await response.json();
            }
        } catch (error) {
            console.error('Error loading config.json:', error);
        }
    }
    
    // If we have data, populate portfolio
    if (data) {
        populatePortfolio(data);
    } else {
        // Fallback content if nothing loads
        showFallbackContent();
    }
}

// Populate portfolio with data from config
function populatePortfolio(data) {
    // Set profile image
    const profileImage = document.getElementById('profile-image');
    if (data.profile.profileImage) {
        profileImage.src = data.profile.profileImage;
        profileImage.alt = `${data.profile.name} - Profile Picture`;
    }

    // Set hero title
    const heroTitle = document.getElementById('hero-title');
    if (data.profile.title) {
        heroTitle.textContent = data.profile.title;
    }

    // Set bio
    const bioText = document.getElementById('bio-text');
    if (data.profile.bio) {
        bioText.textContent = data.profile.bio;
    }

    // Populate projects
    const projectsContainer = document.getElementById('projects-container');
    if (data.projects && data.projects.length > 0) {
        projectsContainer.innerHTML = '';
        data.projects.forEach(project => {
            const projectCard = createProjectCard(project);
            projectsContainer.appendChild(projectCard);
        });
    } else {
        projectsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No projects added yet. Edit config.json to add your projects.</p>';
    }

    // Update social links
    if (data.socialLinks) {
        const githubLink = document.querySelector('a[href="https://github.com"]');
        const linkedinLink = document.querySelector('a[href="https://linkedin.com"]');
        
        if (data.socialLinks.github && githubLink) {
            githubLink.href = data.socialLinks.github;
        }
        if (data.socialLinks.linkedin && linkedinLink) {
            linkedinLink.href = data.socialLinks.linkedin;
        }
    }
}

// Create project card element
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    card.innerHTML = `
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-description">${escapeHtml(project.description)}</p>
        <a href="${escapeHtml(project.githubLink)}" target="_blank" rel="noopener noreferrer" class="project-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View on GitHub
        </a>
    `;
    
    return card;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show fallback content if config fails to load
function showFallbackContent() {
    const profileImage = document.getElementById('profile-image');
    profileImage.src = 'https://via.placeholder.com/400';
    
    const bioText = document.getElementById('bio-text');
    bioText.textContent = 'Welcome to my portfolio. Please configure your bio in config.json';
    
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Please configure your projects in config.json</p>';
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    loadPortfolioData();
    
    // Add smooth scroll behavior to navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

