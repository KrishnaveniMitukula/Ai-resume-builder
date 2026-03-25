// ==================== STATE ====================
let currentStep = 1;
const totalSteps = 7;
let currentTemplate = 'modern';
let resumeData = {};
let aiTargetField = null;
let profilePhotoData = null;
let accentColor = '#6c5ce7';
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

// ==================== LOGIN LOGIC ====================
function requireLogin() {
    if (isLoggedIn) {
        showSection('builder');
    } else {
        document.getElementById('loginModal').classList.add('active');
    }
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function handleLogin(e) {
    e.preventDefault();
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    closeLoginModal();
    showToast('Login successful!');
    showSection('builder');
}

// ==================== PARTICLES ====================
(function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);
    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`; ctx.fill();
        }
    }
    for (let i = 0; i < 80; i++) particles.push(new Particle());
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(108, 92, 231, ${0.1 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5; ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
})();

// ==================== STAT COUNTER ANIMATION ====================
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString();
        }, 30);
    });
}
// Run on load
setTimeout(animateCounters, 500);

// ==================== NAVIGATION ====================
function showSection(section) {
    document.querySelectorAll('.landing-section, .builder-section, .preview-section, .portfolio-section')
        .forEach(s => s.classList.add('hidden'));
    if (section === 'landing') {
        document.getElementById('landingSection').classList.remove('hidden');
    } else if (section === 'builder') {
        document.getElementById('builderSection').classList.remove('hidden');
    } else if (section === 'preview') {
        collectFormData();
        renderResume();
        document.getElementById('previewSection').classList.remove('hidden');
    } else if (section === 'portfolio') {
        collectFormData();
        renderPortfolio();
        document.getElementById('portfolioSection').classList.remove('hidden');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('navLogo').addEventListener('click', (e) => { e.preventDefault(); showSection('landing'); });

// Mobile menu
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    const links = document.getElementById('navLinks');
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '100%';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = 'rgba(10,10,15,0.95)';
    links.style.padding = '1rem 2rem';
    links.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
});

// ==================== FORM STEP NAVIGATION ====================
function changeStep(direction) {
    // Validate current step before moving forward
    if (direction === 1 && !validateStep(currentStep)) return;
    const prev = currentStep;
    currentStep = Math.max(1, Math.min(totalSteps, currentStep + direction));
    document.getElementById(`step${prev}`).classList.remove('active');
    document.getElementById(`step${currentStep}`).classList.add('active');
    updateProgressBar();
    updateNavButtons();
}

function validateStep(step) {
    if (step === 1) {
        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        if (!name) { showToast('Please enter your full name'); document.getElementById('fullName').focus(); return false; }
        if (!email) { showToast('Please enter your email'); document.getElementById('email').focus(); return false; }
    }
    return true;
}

function updateProgressBar() {
    const fill = (currentStep / totalSteps) * 100;
    document.getElementById('progressFill').style.width = fill + '%';
    document.querySelectorAll('.progress-step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 === currentStep) s.classList.add('active');
        else if (i + 1 < currentStep) s.classList.add('completed');
    });
}

function updateNavButtons() {
    document.getElementById('prevBtn').style.display = currentStep > 1 ? 'flex' : 'none';
    document.getElementById('nextBtn').style.display = currentStep < totalSteps ? 'flex' : 'none';
    document.getElementById('generateBtn').style.display = currentStep === totalSteps ? 'flex' : 'none';
}

// Progress step click
document.querySelectorAll('.progress-step').forEach(step => {
    step.addEventListener('click', () => {
        const target = parseInt(step.dataset.step);
        if (target < currentStep || validateStep(currentStep)) {
            document.getElementById(`step${currentStep}`).classList.remove('active');
            currentStep = target;
            document.getElementById(`step${currentStep}`).classList.add('active');
            updateProgressBar();
            updateNavButtons();
        }
    });
});

// ==================== DYNAMIC ENTRIES ====================
function addEducation() {
    const container = document.getElementById('educationEntries');
    const count = container.children.length;
    container.insertAdjacentHTML('beforeend', createEntryHTML('education', count));
    updateRemoveButtons(container);
}
function addExperience() {
    const container = document.getElementById('experienceEntries');
    const count = container.children.length;
    container.insertAdjacentHTML('beforeend', createExpEntryHTML(count));
    updateRemoveButtons(container);
}
function addProject() {
    const container = document.getElementById('projectEntries');
    const count = container.children.length;
    container.insertAdjacentHTML('beforeend', createProjEntryHTML(count));
    updateRemoveButtons(container);
}
function addCertification() {
    const container = document.getElementById('certEntries');
    const count = container.children.length;
    container.insertAdjacentHTML('beforeend', createCertEntryHTML(count));
    updateRemoveButtons(container);
}

function removeEntry(btn) {
    const card = btn.closest('.entry-card');
    const container = card.parentElement;
    card.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
        card.remove();
        updateRemoveButtons(container);
        // Renumber entries
        container.querySelectorAll('.entry-card').forEach((c, i) => {
            const h4 = c.querySelector('h4');
            const text = h4.textContent.replace(/#\d+/, `#${i + 1}`);
            h4.innerHTML = h4.innerHTML.replace(/#\d+/, `#${i + 1}`);
        });
    }, 250);
}

function updateRemoveButtons(container) {
    const cards = container.querySelectorAll('.entry-card');
    cards.forEach(card => {
        const btn = card.querySelector('.remove-entry-btn');
        btn.style.display = cards.length > 1 ? 'inline-flex' : 'none';
    });
}

function createEntryHTML(type, idx) {
    return `<div class="entry-card" data-index="${idx}">
        <div class="entry-header"><h4><i class="fas fa-university"></i> Education #${idx + 1}</h4>
        <button type="button" class="remove-entry-btn" onclick="removeEntry(this)"><i class="fas fa-trash"></i></button></div>
        <div class="form-grid">
            <div class="form-group"><label>Degree / Program</label><input type="text" name="eduDegree" placeholder="e.g., Bachelor of Science in Computer Science"></div>
            <div class="form-group"><label>Institution</label><input type="text" name="eduInstitution" placeholder="e.g., MIT"></div>
            <div class="form-group"><label>Duration</label><input type="text" name="eduDuration" placeholder="e.g., 2019 - 2023"></div>
            <div class="form-group"><label>GPA / Grade</label><input type="text" name="eduGpa" placeholder="e.g., 3.8 / 4.0"></div>
            <div class="form-group full-width"><label>Description (optional)</label><textarea name="eduDescription" rows="2" placeholder="e.g., Relevant coursework, honors..."></textarea></div>
        </div></div>`;
}

function createExpEntryHTML(idx) {
    return `<div class="entry-card" data-index="${idx}">
        <div class="entry-header"><h4><i class="fas fa-building"></i> Experience #${idx + 1}</h4>
        <button type="button" class="remove-entry-btn" onclick="removeEntry(this)"><i class="fas fa-trash"></i></button></div>
        <div class="form-grid">
            <div class="form-group"><label>Job Title</label><input type="text" name="expTitle" placeholder="e.g., Senior Frontend Developer"></div>
            <div class="form-group"><label>Company</label><input type="text" name="expCompany" placeholder="e.g., Google"></div>
            <div class="form-group"><label>Duration</label><input type="text" name="expDuration" placeholder="e.g., Jan 2021 - Present"></div>
            <div class="form-group"><label>Location</label><input type="text" name="expLocation" placeholder="e.g., San Francisco, CA"></div>
            <div class="form-group full-width"><label>Description</label><textarea name="expDescription" rows="4" placeholder="Describe your responsibilities..."></textarea>
            <button type="button" class="ai-suggest-btn" onclick="aiEnhanceEntry(this, 'expDescription')"><i class="fas fa-wand-magic-sparkles"></i> AI Enhance</button></div>
        </div></div>`;
}

function createProjEntryHTML(idx) {
    return `<div class="entry-card" data-index="${idx}">
        <div class="entry-header"><h4><i class="fas fa-code-branch"></i> Project #${idx + 1}</h4>
        <button type="button" class="remove-entry-btn" onclick="removeEntry(this)"><i class="fas fa-trash"></i></button></div>
        <div class="form-grid">
            <div class="form-group"><label>Project Name</label><input type="text" name="projName" placeholder="e.g., E-commerce Platform"></div>
            <div class="form-group"><label>Technologies Used</label><input type="text" name="projTech" placeholder="e.g., React, Node.js, MongoDB"></div>
            <div class="form-group"><label>Project Link</label><input type="url" name="projLink" placeholder="e.g., https://github.com/yourproject"></div>
            <div class="form-group"><label>Duration</label><input type="text" name="projDuration" placeholder="e.g., Mar 2023 - Jun 2023"></div>
            <div class="form-group full-width"><label>Description</label><textarea name="projDescription" rows="3" placeholder="Describe the project..."></textarea>
            <button type="button" class="ai-suggest-btn" onclick="aiEnhanceEntry(this, 'projDescription')"><i class="fas fa-wand-magic-sparkles"></i> AI Enhance</button></div>
        </div></div>`;
}

function createCertEntryHTML(idx) {
    return `<div class="entry-card" data-index="${idx}">
        <div class="entry-header"><h4><i class="fas fa-award"></i> Certification #${idx + 1}</h4>
        <button type="button" class="remove-entry-btn" onclick="removeEntry(this)"><i class="fas fa-trash"></i></button></div>
        <div class="form-grid">
            <div class="form-group"><label>Certification Name</label><input type="text" name="certName" placeholder="e.g., AWS Certified Solutions Architect"></div>
            <div class="form-group"><label>Issuing Organization</label><input type="text" name="certOrg" placeholder="e.g., Amazon Web Services"></div>
            <div class="form-group"><label>Date Obtained</label><input type="text" name="certDate" placeholder="e.g., June 2023"></div>
            <div class="form-group"><label>Credential ID</label><input type="text" name="certId" placeholder="e.g., ABC123XYZ"></div>
        </div></div>`;
}

// ==================== DATA COLLECTION ====================
function collectFormData() {
    resumeData = {
        fullName: val('fullName'),
        jobTitle: val('jobTitle'),
        email: val('email'),
        phone: val('phone'),
        location: val('location'),
        website: val('website'),
        summary: val('summary'),
        technicalSkills: val('technicalSkills').split(',').map(s => s.trim()).filter(Boolean),
        softSkills: val('softSkills').split(',').map(s => s.trim()).filter(Boolean),
        languages: val('languages'),
        tools: val('tools'),
        achievements: val('achievements').split('\n').map(s => s.trim()).filter(Boolean),
        hobbies: val('hobbies'),
        socialGithub: val('socialGithub'),
        socialLinkedin: val('socialLinkedin'),
        socialTwitter: val('socialTwitter'),
        photo: profilePhotoData,
        education: collectEntries('educationEntries', ['eduDegree', 'eduInstitution', 'eduDuration', 'eduGpa', 'eduDescription']),
        experience: collectEntries('experienceEntries', ['expTitle', 'expCompany', 'expDuration', 'expLocation', 'expDescription']),
        projects: collectEntries('projectEntries', ['projName', 'projTech', 'projLink', 'projDuration', 'projDescription']),
        certifications: collectEntries('certEntries', ['certName', 'certOrg', 'certDate', 'certId']),
    };
    saveToLocalStorage();
}

function val(id) { return (document.getElementById(id)?.value || '').trim(); }

function collectEntries(containerId, fields) {
    const entries = [];
    document.getElementById(containerId).querySelectorAll('.entry-card').forEach(card => {
        const entry = {};
        fields.forEach(f => {
            const el = card.querySelector(`[name="${f}"]`);
            entry[f] = el ? el.value.trim() : '';
        });
        // Only add if at least one field has data
        if (Object.values(entry).some(v => v)) entries.push(entry);
    });
    return entries;
}

// ==================== GENERATE RESUME ====================
function generateResume() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('active');
    collectFormData();
    setTimeout(() => {
        renderResume();
        overlay.classList.remove('active');
        showSection('preview');
        showToast('Resume generated successfully!');
    }, 1500);
}

// ==================== TEMPLATE SWITCHING ====================
function switchTemplate(template) {
    currentTemplate = template;
    document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.template-btn[data-template="${template}"]`).classList.add('active');
    renderResume();
}

// ==================== RESUME RENDERING ====================
function renderResume() {
    const d = resumeData;
    const preview = document.getElementById('resumePreview');
    if (currentTemplate === 'creative') {
        preview.innerHTML = renderCreativeTemplate(d);
    } else if (currentTemplate === 'executive') {
        preview.innerHTML = renderExecutiveTemplate(d);
    } else {
        preview.innerHTML = renderStandardTemplate(d, currentTemplate);
    }
    preview.className = `resume-preview resume-${currentTemplate}`;
}

function renderContactRow(d) {
    let items = [];
    if (d.email) items.push(`<span><i class="fas fa-envelope"></i> ${d.email}</span>`);
    if (d.phone) items.push(`<span><i class="fas fa-phone"></i> ${d.phone}</span>`);
    if (d.location) items.push(`<span><i class="fas fa-location-dot"></i> ${d.location}</span>`);
    if (d.website) items.push(`<span><i class="fas fa-globe"></i> ${d.website}</span>`);
    return items.join('');
}

function renderStandardTemplate(d, tpl) {
    return `
        <div class="resume-header">
            ${d.photo ? `<img src="${d.photo}" class="resume-photo" alt="Profile">` : ''}
            <h1>${d.fullName || 'Your Name'}</h1>
            <div class="job-title">${d.jobTitle || 'Professional Title'}</div>
            <div class="contact-row">${renderContactRow(d)}</div>
        </div>
        <div class="resume-body">
            ${d.summary ? `<div class="resume-section"><h2>Professional Summary</h2><p class="summary-text">${d.summary}</p></div>` : ''}
            ${d.experience.length ? `<div class="resume-section"><h2>Experience</h2>${d.experience.map(e => `
                <div class="resume-entry">
                    <div class="entry-title">${e.expTitle}</div>
                    <div class="entry-subtitle">${e.expCompany}</div>
                    <div class="entry-meta">${[e.expDuration, e.expLocation].filter(Boolean).join(' | ')}</div>
                    <p class="entry-desc">${e.expDescription}</p>
                </div>`).join('')}</div>` : ''}
            ${d.education.length ? `<div class="resume-section"><h2>Education</h2>${d.education.map(e => `
                <div class="resume-entry">
                    <div class="entry-title">${e.eduDegree}</div>
                    <div class="entry-subtitle">${e.eduInstitution}</div>
                    <div class="entry-meta">${[e.eduDuration, e.eduGpa ? 'GPA: ' + e.eduGpa : ''].filter(Boolean).join(' | ')}</div>
                    ${e.eduDescription ? `<p class="entry-desc">${e.eduDescription}</p>` : ''}
                </div>`).join('')}</div>` : ''}
            ${d.technicalSkills.length || d.softSkills.length ? `<div class="resume-section"><h2>Skills</h2>
                <div class="skills-grid">${[...d.technicalSkills, ...d.softSkills].map(s => `<span class="skill-tag">${s}</span>`).join('')}</div></div>` : ''}
            ${d.projects.length ? `<div class="resume-section"><h2>Projects</h2>${d.projects.map(p => `
                <div class="resume-entry">
                    <div class="entry-title">${p.projName}</div>
                    <div class="entry-subtitle">${p.projTech}</div>
                    <div class="entry-meta">${p.projDuration}</div>
                    <p class="entry-desc">${p.projDescription}</p>
                </div>`).join('')}</div>` : ''}
            ${d.certifications.length ? `<div class="resume-section"><h2>Certifications</h2>${d.certifications.map(c => `
                <div class="resume-entry">
                    <div class="entry-title">${c.certName}</div>
                    <div class="entry-subtitle">${c.certOrg}</div>
                    <div class="entry-meta">${[c.certDate, c.certId ? 'ID: ' + c.certId : ''].filter(Boolean).join(' | ')}</div>
                </div>`).join('')}</div>` : ''}
            ${d.achievements.length ? `<div class="resume-section"><h2>Achievements</h2>${d.achievements.map(a => `<div class="resume-entry"><p class="entry-desc">• ${a}</p></div>`).join('')}</div>` : ''}
            ${d.languages ? `<div class="resume-section"><h2>Languages</h2><p class="entry-desc">${d.languages}</p></div>` : ''}
        </div>`;
}

function renderCreativeTemplate(d) {
    return `
        <div class="resume-sidebar">
            <h1>${d.fullName || 'Your Name'}</h1>
            <div class="job-title">${d.jobTitle || 'Professional Title'}</div>
            <div class="sidebar-section"><h3>Contact</h3>
                ${d.email ? `<p><i class="fas fa-envelope"></i> ${d.email}</p>` : ''}
                ${d.phone ? `<p><i class="fas fa-phone"></i> ${d.phone}</p>` : ''}
                ${d.location ? `<p><i class="fas fa-location-dot"></i> ${d.location}</p>` : ''}
            </div>
            ${d.technicalSkills.length ? `<div class="sidebar-section"><h3>Skills</h3><ul>${d.technicalSkills.map(s => `<li>• ${s}</li>`).join('')}</ul></div>` : ''}
            ${d.softSkills.length ? `<div class="sidebar-section"><h3>Soft Skills</h3><ul>${d.softSkills.map(s => `<li>• ${s}</li>`).join('')}</ul></div>` : ''}
            ${d.languages ? `<div class="sidebar-section"><h3>Languages</h3><p>${d.languages}</p></div>` : ''}
        </div>
        <div class="resume-main">
            ${d.summary ? `<div class="resume-section"><h2>About Me</h2><p class="summary-text">${d.summary}</p></div>` : ''}
            ${d.experience.length ? `<div class="resume-section"><h2>Experience</h2>${d.experience.map(e => `
                <div class="resume-entry"><div class="entry-title">${e.expTitle}</div><div class="entry-subtitle">${e.expCompany}</div>
                <div class="entry-meta">${[e.expDuration, e.expLocation].filter(Boolean).join(' | ')}</div>
                <p class="entry-desc">${e.expDescription}</p></div>`).join('')}</div>` : ''}
            ${d.education.length ? `<div class="resume-section"><h2>Education</h2>${d.education.map(e => `
                <div class="resume-entry"><div class="entry-title">${e.eduDegree}</div><div class="entry-subtitle">${e.eduInstitution}</div>
                <div class="entry-meta">${[e.eduDuration, e.eduGpa ? 'GPA: ' + e.eduGpa : ''].filter(Boolean).join(' | ')}</div></div>`).join('')}</div>` : ''}
            ${d.projects.length ? `<div class="resume-section"><h2>Projects</h2>${d.projects.map(p => `
                <div class="resume-entry"><div class="entry-title">${p.projName}</div><div class="entry-subtitle">${p.projTech}</div>
                <div class="entry-meta">${p.projDuration}</div><p class="entry-desc">${p.projDescription}</p></div>`).join('')}</div>` : ''}
            ${d.certifications.length ? `<div class="resume-section"><h2>Certifications</h2>${d.certifications.map(c => `
                <div class="resume-entry"><div class="entry-title">${c.certName}</div><div class="entry-subtitle">${c.certOrg} — ${c.certDate}</div></div>`).join('')}</div>` : ''}
        </div>`;
}

function renderExecutiveTemplate(d) {
    return `
        <div class="resume-header">
            <div class="header-left">
                <h1>${d.fullName || 'Your Name'}</h1>
                <div class="job-title">${d.jobTitle || 'Professional Title'}</div>
            </div>
            <div class="header-right">
                ${d.email ? `<div><i class="fas fa-envelope"></i> ${d.email}</div>` : ''}
                ${d.phone ? `<div><i class="fas fa-phone"></i> ${d.phone}</div>` : ''}
                ${d.location ? `<div><i class="fas fa-location-dot"></i> ${d.location}</div>` : ''}
                ${d.website ? `<div><i class="fas fa-globe"></i> ${d.website}</div>` : ''}
            </div>
        </div>
        <div class="resume-body">
            ${d.summary ? `<div class="resume-section"><h2>Executive Summary</h2><p class="summary-text">${d.summary}</p></div>` : ''}
            ${d.experience.length ? `<div class="resume-section"><h2>Professional Experience</h2>${d.experience.map(e => `
                <div class="resume-entry"><div class="entry-title">${e.expTitle}</div><div class="entry-subtitle">${e.expCompany}</div>
                <div class="entry-meta">${[e.expDuration, e.expLocation].filter(Boolean).join(' | ')}</div>
                <p class="entry-desc">${e.expDescription}</p></div>`).join('')}</div>` : ''}
            ${d.education.length ? `<div class="resume-section"><h2>Education</h2>${d.education.map(e => `
                <div class="resume-entry"><div class="entry-title">${e.eduDegree}</div><div class="entry-subtitle">${e.eduInstitution}</div>
                <div class="entry-meta">${[e.eduDuration, e.eduGpa ? 'GPA: ' + e.eduGpa : ''].filter(Boolean).join(' | ')}</div></div>`).join('')}</div>` : ''}
            ${d.technicalSkills.length ? `<div class="resume-section"><h2>Core Competencies</h2>
                <div class="skills-grid">${d.technicalSkills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div></div>` : ''}
            ${d.projects.length ? `<div class="resume-section"><h2>Key Projects</h2>${d.projects.map(p => `
                <div class="resume-entry"><div class="entry-title">${p.projName}</div><div class="entry-subtitle">${p.projTech}</div>
                <p class="entry-desc">${p.projDescription}</p></div>`).join('')}</div>` : ''}
            ${d.certifications.length ? `<div class="resume-section"><h2>Certifications</h2>${d.certifications.map(c => `
                <div class="resume-entry"><div class="entry-title">${c.certName}</div><div class="entry-subtitle">${c.certOrg} — ${c.certDate}</div></div>`).join('')}</div>` : ''}
            ${d.achievements.length ? `<div class="resume-section"><h2>Achievements</h2>${d.achievements.map(a => `<div class="resume-entry"><p class="entry-desc">• ${a}</p></div>`).join('')}</div>` : ''}
        </div>`;
}

// ==================== PORTFOLIO RENDERING ====================
function renderPortfolio() {
    const d = resumeData;
    const page = document.getElementById('portfolioPage');
    page.innerHTML = `
        <div class="portfolio-hero">
            <div class="portfolio-hero-content">
                ${d.photo ? `<img src="${d.photo}" class="portfolio-avatar" alt="${d.fullName}">` : ''}
                <h1>${d.fullName || 'Your Name'}</h1>
                <div class="portfolio-title">${d.jobTitle || 'Professional'}</div>
                <p class="portfolio-summary">${d.summary || 'Welcome to my portfolio.'}</p>
                <div class="portfolio-social-links">
                    ${d.socialGithub ? `<a href="${d.socialGithub}" target="_blank"><i class="fab fa-github"></i></a>` : ''}
                    ${d.socialLinkedin ? `<a href="${d.socialLinkedin}" target="_blank"><i class="fab fa-linkedin-in"></i></a>` : ''}
                    ${d.socialTwitter ? `<a href="${d.socialTwitter}" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
                    ${d.email ? `<a href="mailto:${d.email}"><i class="fas fa-envelope"></i></a>` : ''}
                </div>
            </div>
        </div>
        ${d.technicalSkills.length || d.softSkills.length ? `
        <div class="portfolio-content-section">
            <h2><i class="fas fa-code"></i> Skills</h2>
            <div class="portfolio-skill-bar-container">
                ${d.technicalSkills.map(s => {
                    const level = getSkillLevel(s);
                    return `<div class="skill-bar-item">
                        <div class="skill-bar-header"><span class="skill-bar-name">${s}</span><span class="skill-bar-percent">${level}%</span></div>
                        <div class="skill-bar-track"><div class="skill-bar-fill" data-width="${level}"></div></div>
                    </div>`;
                }).join('')}
            </div>
            <div class="portfolio-skills-grid">
                ${d.softSkills.map(s => `<span class="portfolio-skill-tag">${s}</span>`).join('')}
            </div>
        </div>` : ''}
        ${d.experience.length ? `
        <div class="portfolio-content-section">
            <h2><i class="fas fa-briefcase"></i> Experience</h2>
            ${d.experience.map(e => `
                <div class="portfolio-card">
                    <h3>${e.expTitle}</h3>
                    <div class="card-subtitle">${e.expCompany}</div>
                    <div class="card-meta">${[e.expDuration, e.expLocation].filter(Boolean).join(' • ')}</div>
                    <p>${e.expDescription}</p>
                </div>`).join('')}
        </div>` : ''}
        ${d.projects.length ? `
        <div class="portfolio-content-section">
            <h2><i class="fas fa-diagram-project"></i> Projects</h2>
            ${d.projects.map(p => `
                <div class="portfolio-card">
                    <h3>${p.projName} ${p.projLink ? `<a href="${p.projLink}" target="_blank" style="color:var(--accent-3);font-size:0.8rem;margin-left:0.5rem"><i class="fas fa-external-link-alt"></i></a>` : ''}</h3>
                    <div class="card-meta">${p.projDuration}</div>
                    <p>${p.projDescription}</p>
                    ${p.projTech ? `<div class="project-tech">${p.projTech.split(',').map(t => `<span class="tech-tag">${t.trim()}</span>`).join('')}</div>` : ''}
                </div>`).join('')}
        </div>` : ''}
        ${d.education.length ? `
        <div class="portfolio-content-section">
            <h2><i class="fas fa-graduation-cap"></i> Education</h2>
            ${d.education.map(e => `
                <div class="portfolio-card">
                    <h3>${e.eduDegree}</h3>
                    <div class="card-subtitle">${e.eduInstitution}</div>
                    <div class="card-meta">${[e.eduDuration, e.eduGpa ? 'GPA: ' + e.eduGpa : ''].filter(Boolean).join(' • ')}</div>
                    ${e.eduDescription ? `<p>${e.eduDescription}</p>` : ''}
                </div>`).join('')}
        </div>` : ''}
        ${d.certifications.length ? `
        <div class="portfolio-content-section">
            <h2><i class="fas fa-certificate"></i> Certifications</h2>
            ${d.certifications.map(c => `
                <div class="portfolio-card">
                    <h3>${c.certName}</h3>
                    <div class="card-subtitle">${c.certOrg}</div>
                    <div class="card-meta">${c.certDate}</div>
                </div>`).join('')}
        </div>` : ''}
        <div class="portfolio-contact-section">
            <h2>Let's <span class="gradient-text">Connect</span></h2>
            <p>I'm always open to new opportunities and collaborations.</p>
            <div class="contact-grid">
                ${d.email ? `<a href="mailto:${d.email}" class="contact-item"><i class="fas fa-envelope"></i> ${d.email}</a>` : ''}
                ${d.phone ? `<span class="contact-item"><i class="fas fa-phone"></i> ${d.phone}</span>` : ''}
                ${d.location ? `<span class="contact-item"><i class="fas fa-location-dot"></i> ${d.location}</span>` : ''}
            </div>
            <div class="portfolio-contact-form" style="margin-top:2rem">
                <div class="form-group"><input type="text" placeholder="Your Name" id="contactName"></div>
                <div class="form-group"><input type="email" placeholder="Your Email" id="contactEmail"></div>
                <div class="form-group"><textarea rows="4" placeholder="Your Message" id="contactMessage"></textarea></div>
                <button class="btn btn-primary" onclick="sendContactMessage()"><i class="fas fa-paper-plane"></i> Send Message</button>
            </div>
        </div>`;
    // Animate skill bars
    setTimeout(() => {
        document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
        });
    }, 300);
}

// ==================== AI ENHANCEMENT ====================
const aiEnhancements = {
    summary: [
        (t) => t.replace(/i am/gi, 'I am').replace(/\bi\b/g, 'I'),
        (t) => {
            if (!t.endsWith('.')) t += '.';
            const words = t.split(' ');
            if (words.length < 15) return `Results-driven professional with a strong background in delivering high-impact solutions. ${t} Passionate about leveraging cutting-edge technologies to drive innovation and organizational growth.`;
            return t;
        },
        (t) => t.replace(/good at/gi, 'proficient in').replace(/worked on/gi, 'spearheaded').replace(/helped/gi, 'facilitated').replace(/made/gi, 'developed').replace(/did/gi, 'executed'),
    ],
    experience: [
        (t) => t.replace(/\bworked on\b/gi, 'Engineered').replace(/\bbuilt\b/gi, 'Architected and developed').replace(/\bhelped\b/gi, 'Collaborated to').replace(/\bmade\b/gi, 'Designed and implemented').replace(/\bdid\b/gi, 'Executed'),
        (t) => t.replace(/\bimproved\b/gi, 'Enhanced').replace(/\bfixed\b/gi, 'Resolved').replace(/\bmanaged\b/gi, 'Orchestrated').replace(/\bcreated\b/gi, 'Pioneered'),
        (t) => {
            const sentences = t.split(/[.!]\s*/).filter(Boolean);
            return sentences.map(s => {
                s = s.trim();
                if (s && !s.startsWith('•')) s = '• ' + s.charAt(0).toUpperCase() + s.slice(1);
                return s;
            }).join('\n');
        }
    ],
    project: [
        (t) => t.replace(/\bbuilt\b/gi, 'Developed').replace(/\bused\b/gi, 'Leveraged').replace(/\bputs\b/gi, 'Integrates'),
        (t) => { if (t.length < 50) return `${t}. This project demonstrates proficiency in modern development practices and problem-solving skills.`; return t; },
    ]
};

function aiEnhance(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field || !field.value.trim()) { showToast('Please enter some text first'); return; }
    aiTargetField = field;
    showAiModal(field.value, 'summary');
}

function aiEnhanceEntry(btn, fieldName) {
    const card = btn.closest('.entry-card');
    const field = card.querySelector(`[name="${fieldName}"]`);
    if (!field || !field.value.trim()) { showToast('Please enter some text first'); return; }
    aiTargetField = field;
    const type = fieldName.startsWith('exp') ? 'experience' : 'project';
    showAiModal(field.value, type);
}

function showAiModal(originalText, type) {
    const modal = document.getElementById('aiModal');
    const loading = document.getElementById('aiLoading');
    const result = document.getElementById('aiResult');
    modal.classList.add('active');
    loading.style.display = 'block';
    result.style.display = 'none';
    setTimeout(() => {
        let enhanced = originalText;
        const enhancers = aiEnhancements[type] || aiEnhancements.summary;
        enhancers.forEach(fn => { enhanced = fn(enhanced); });
        document.getElementById('aiOriginal').textContent = originalText;
        document.getElementById('aiEnhanced').textContent = enhanced;
        loading.style.display = 'none';
        result.style.display = 'block';
    }, 1500);
}

function applyAiSuggestion() {
    if (aiTargetField) {
        aiTargetField.value = document.getElementById('aiEnhanced').textContent;
        showToast('AI enhancement applied!');
    }
    closeAiModal();
}

function closeAiModal() {
    document.getElementById('aiModal').classList.remove('active');
    aiTargetField = null;
}

// ==================== PDF DOWNLOAD ====================
function downloadPDF() {
    const element = document.getElementById('resumePreview');
    if (!element || !element.innerHTML.trim()) {
        showToast('Please generate a resume first');
        return;
    }
    showToast('Generating PDF...');
    const filename = `${resumeData.fullName || 'Resume'}_Resume.pdf`;
    const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    // Workaround for Chrome/Edge bug where filenames are changed to UUIDs
    html2pdf().set(opt).from(element).toPdf().get('pdf').then(function (pdf) {
        const blob = pdf.output('blob');
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setTimeout(() => URL.revokeObjectURL(blobUrl), 100);
        showToast('PDF downloaded successfully!');
    });
}

// ==================== WORD DOWNLOAD ====================
function downloadWord() {
    const element = document.getElementById('resumePreview');
    if (!element || !element.innerHTML.trim()) {
        showToast('Please generate a resume first');
        return;
    }
    
    showToast('Generating Word Document...');
    const filename = `${resumeData.fullName || 'Resume'}_Resume.doc`;
    
    // Create HTML structure compatible with MS Word
    const preHtml = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Resume</title></head><body>";
    const postHtml = "</body></html>";
    const html = preHtml + element.innerHTML + postHtml;

    const blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });
    
    // Create a link and trigger download
    const url = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(html);
    
    const downloadLink = document.createElement("a");
    document.body.appendChild(downloadLink);
    
    if(navigator.msSaveOrOpenBlob ){
        navigator.msSaveOrOpenBlob(blob, filename);
    } else {
        downloadLink.href = url;
        downloadLink.download = filename;
        downloadLink.click();
    }
    document.body.removeChild(downloadLink);
    showToast('Word Document downloaded successfully!');
}

// ==================== TOAST ====================
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ==================== SCROLL ANIMATIONS ====================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .step-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ==================== THEME TOGGLE ====================
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    document.getElementById('themeIcon').className = isLight ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}
// Load saved theme
(function loadTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.body.classList.add('light-theme');
        document.getElementById('themeIcon').className = 'fas fa-sun';
    }
})();

// ==================== LOCALSTORAGE SAVE/LOAD ====================
function saveToLocalStorage() {
    const formData = {};
    const fields = ['fullName', 'jobTitle', 'email', 'phone', 'location', 'website', 'summary',
        'technicalSkills', 'softSkills', 'languages', 'tools', 'achievements', 'hobbies',
        'socialGithub', 'socialLinkedin', 'socialTwitter'];
    fields.forEach(id => { const el = document.getElementById(id); if (el) formData[id] = el.value; });
    formData._photo = profilePhotoData;
    try { localStorage.setItem('resumeFormData', JSON.stringify(formData)); } catch(e) {}
}

function loadFromLocalStorage() {
    try {
        const saved = JSON.parse(localStorage.getItem('resumeFormData'));
        if (!saved) return;
        Object.keys(saved).forEach(id => {
            if (id === '_photo') { profilePhotoData = saved[id]; return; }
            const el = document.getElementById(id);
            if (el && saved[id]) el.value = saved[id];
        });
        if (profilePhotoData) {
            const preview = document.getElementById('photoPreview');
            preview.innerHTML = `<img src="${profilePhotoData}" alt="Profile">`;
        }
        showToast('Previous progress restored!');
    } catch(e) {}
}
// Auto-load on page init
loadFromLocalStorage();

// Auto-save every 10 seconds
setInterval(() => {
    const form = document.getElementById('resumeForm');
    if (form && !document.getElementById('builderSection').classList.contains('hidden')) {
        saveToLocalStorage();
    }
}, 10000);

// ==================== PHOTO UPLOAD ====================
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { showToast('Photo must be under 2MB'); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        profilePhotoData = e.target.result;
        const preview = document.getElementById('photoPreview');
        preview.innerHTML = `<img src="${profilePhotoData}" alt="Profile">`;
        showToast('Photo uploaded!');
    };
    reader.readAsDataURL(file);
}
// Click handler for photo area
document.getElementById('photoUploadArea')?.addEventListener('click', () => {
    document.getElementById('profilePhoto').click();
});

// ==================== COLOR PICKER ====================
function changeAccentColor(color) {
    accentColor = color;
    document.querySelectorAll('.color-preset').forEach(b => b.classList.remove('active'));
    const match = document.querySelector(`.color-preset[data-color="${color}"]`);
    if (match) match.classList.add('active');
    // Re-render resume with new accent
    renderResume();
    showToast('Accent color updated!');
}

// ==================== SKILL LEVEL GENERATOR ====================
function getSkillLevel(skill) {
    // Generate consistent pseudo-random skill level based on skill name
    let hash = 0;
    for (let i = 0; i < skill.length; i++) {
        hash = skill.charCodeAt(i) + ((hash << 5) - hash);
    }
    return 65 + Math.abs(hash % 30); // Range: 65-95%
}

// ==================== PRINT RESUME ====================
function printResume() {
    const previewSection = document.getElementById('previewSection');
    if (previewSection.classList.contains('hidden')) {
        showToast('Please generate a resume first');
        return;
    }
    window.print();
}

// ==================== SHARE PORTFOLIO ====================
function sharePortfolio() {
    collectFormData();
    // Create a compact shareable data object
    const shareData = {
        n: resumeData.fullName, t: resumeData.jobTitle,
        e: resumeData.email, s: resumeData.summary
    };
    const encoded = btoa(encodeURIComponent(JSON.stringify(shareData)));
    const shareUrl = `${window.location.origin}${window.location.pathname}#shared=${encoded}`;

    // Copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Share link copied to clipboard!');
    }).catch(() => {
        // Fallback
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast('Share link copied!');
    });
}

// ==================== CONTACT FORM ====================
function sendContactMessage() {
    const name = document.getElementById('contactName')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();
    const message = document.getElementById('contactMessage')?.value.trim();
    if (!name || !email || !message) {
        showToast('Please fill all fields');
        return;
    }
    // Open mailto with pre-filled data
    const mailto = `mailto:${resumeData.email}?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.open(mailto);
    showToast('Opening email client...');
    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
}
