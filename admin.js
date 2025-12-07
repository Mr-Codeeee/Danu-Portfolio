// Load portfolio data from localStorage or config.json
async function loadPortfolioData() {
    let data = null;
    
    // Try to load from localStorage first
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
        } catch (e) {
            console.error('Error loading config.json:', e);
        }
    }
    
    // If still no data, use defaults
    if (!data) {
        data = {
            profile: {
                name: "Muhammad Daniyal Khan",
                title: "Full Stack Developer",
                profileImage: "https://via.placeholder.com/400",
                bio: ""
            },
            projects: [],
            socialLinks: {
                github: "https://github.com",
                linkedin: "https://linkedin.com"
            }
        };
    }
    
    return data;
}

// Save portfolio data to localStorage
function savePortfolioData(data) {
    localStorage.setItem('portfolio_data', JSON.stringify(data));
    showMessage('Portfolio saved successfully!', 'success');
}

// Populate admin form with current data
async function populateAdminForm() {
    const data = await loadPortfolioData();
    
    // Populate profile fields
    document.getElementById('profile-image-url').value = data.profile.profileImage || '';
    document.getElementById('profile-title').value = data.profile.title || '';
    document.getElementById('bio-textarea').value = data.profile.bio || '';
    
    // Update profile preview
    const profileImage = data.profile.profileImage || 'https://via.placeholder.com/400';
    updateProfilePreview(profileImage);
    
    // Show edit button if image exists
    if (profileImage && profileImage !== 'https://via.placeholder.com/400') {
        document.getElementById('edit-image-btn').style.display = 'block';
    }
    
    // Populate social links
    document.getElementById('github-link').value = data.socialLinks?.github || '';
    document.getElementById('linkedin-link').value = data.socialLinks?.linkedin || '';
    
    // Populate projects
    displayProjects(data.projects || []);
}

// Handle image file upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
        showMessage('Please select a valid image file.', 'error');
        return;
    }
    
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showMessage('Image size should be less than 5MB.', 'error');
        return;
    }
    
    // Read file as data URL
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        // Store in localStorage
        document.getElementById('profile-image-url').value = dataUrl;
        updateProfilePreview(dataUrl);
        // Show edit button
        document.getElementById('edit-image-btn').style.display = 'block';
        showMessage('Image uploaded successfully! You can now adjust it using "Adjust & Crop Image" button.', 'success');
    };
    reader.onerror = function() {
        showMessage('Error reading image file.', 'error');
    };
    reader.readAsDataURL(file);
}

// Update profile preview
function updateProfilePreview(imageSrc) {
    const previewImg = document.getElementById('profile-preview-img');
    if (imageSrc) {
        previewImg.src = imageSrc;
        previewImg.style.display = 'block';
    } else {
        previewImg.src = 'https://via.placeholder.com/400';
        previewImg.style.display = 'block';
    }
}

// Update preview when URL changes
function updatePreview() {
    const url = document.getElementById('profile-image-url').value.trim();
    if (url) {
        updateProfilePreview(url);
        // Show edit button if image exists
        document.getElementById('edit-image-btn').style.display = 'block';
    } else {
        document.getElementById('edit-image-btn').style.display = 'none';
    }
}

// Display projects in admin panel
function displayProjects(projects) {
    const projectsList = document.getElementById('projects-list');
    
    if (projects.length === 0) {
        projectsList.innerHTML = '<p class="no-projects">No projects added yet.</p>';
        return;
    }
    
    projectsList.innerHTML = projects.map((project, index) => `
        <div class="project-item">
            <div class="project-item-content">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <a href="${escapeHtml(project.githubLink)}" target="_blank" class="project-github-link">${escapeHtml(project.githubLink)}</a>
            </div>
            <button class="btn btn-danger" onclick="deleteProject(${index})">Delete</button>
        </div>
    `).join('');
}

// Save profile settings
async function saveProfile() {
    const data = await loadPortfolioData();
    
    const imageUrl = document.getElementById('profile-image-url').value.trim();
    if (!imageUrl) {
        showMessage('Please provide a profile picture URL or upload an image.', 'error');
        return;
    }
    
    data.profile.profileImage = imageUrl;
    data.profile.title = document.getElementById('profile-title').value.trim();
    data.profile.bio = document.getElementById('bio-textarea').value.trim();
    
    savePortfolioData(data);
    
    // Update preview after saving
    updateProfilePreview(imageUrl);
}

// Add new project
async function addProject() {
    const title = document.getElementById('project-title').value.trim();
    const description = document.getElementById('project-description').value.trim();
    const githubLink = document.getElementById('project-github').value.trim();
    
    if (!title || !description || !githubLink) {
        showMessage('Please fill in all project fields.', 'error');
        return;
    }
    
    const data = await loadPortfolioData();
    if (!data.projects) {
        data.projects = [];
    }
    
    data.projects.push({
        title: title,
        description: description,
        githubLink: githubLink
    });
    
    savePortfolioData(data);
    
    // Clear form
    document.getElementById('project-title').value = '';
    document.getElementById('project-description').value = '';
    document.getElementById('project-github').value = '';
    
    // Refresh projects list
    displayProjects(data.projects);
}

// Delete project
async function deleteProject(index) {
    if (!confirm('Are you sure you want to delete this project?')) {
        return;
    }
    
    const data = await loadPortfolioData();
    if (data.projects && data.projects[index]) {
        data.projects.splice(index, 1);
        savePortfolioData(data);
        displayProjects(data.projects);
    }
}

// Save social links
async function saveSocialLinks() {
    const data = await loadPortfolioData();
    
    if (!data.socialLinks) {
        data.socialLinks = {};
    }
    
    data.socialLinks.github = document.getElementById('github-link').value.trim();
    data.socialLinks.linkedin = document.getElementById('linkedin-link').value.trim();
    
    savePortfolioData(data);
}

// Show message
function showMessage(text, type = 'success') {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `message message-${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
    populateAdminForm();
});

