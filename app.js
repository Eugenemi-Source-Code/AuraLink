document.addEventListener('DOMContentLoaded', () => {
    // 1. Profile Section
    document.getElementById('avatar-img').src = CONFIG.profile.avatarUrl;
    document.getElementById('profile-name').textContent = CONFIG.profile.name;
    document.getElementById('profile-title').textContent = CONFIG.profile.title;
    document.getElementById('profile-bio').textContent = CONFIG.profile.bio;
    document.title = `${CONFIG.profile.name} - Creator Hub`;

    // 2. Social Icons
    const socialContainer = document.getElementById('social-container');
    CONFIG.socials.forEach(social => {
        const a = document.createElement('a');
        a.href = social.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "social-icon";
        a.setAttribute('aria-label', social.icon);
        
        const icon = document.createElement('i');
        icon.className = `bx bxl-${social.icon}`;
        
        a.appendChild(icon);
        socialContainer.appendChild(a);
    });

    // 3. Newsletter Section
    const newsletterContainer = document.getElementById('newsletter-container');
    if (CONFIG.newsletter && CONFIG.newsletter.enabled) {
        document.getElementById('newsletter-title').textContent = CONFIG.newsletter.title;
        document.getElementById('newsletter-desc').textContent = CONFIG.newsletter.description;
    } else {
        newsletterContainer.style.display = 'none';
    }

    // 4. Links Section
    const linksContainer = document.getElementById('links-container');
    CONFIG.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.className = `glass-card link-card ${link.isFeatured ? 'featured' : ''}`;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        
        const contentDiv = document.createElement('div');
        contentDiv.className = "link-content";
        
        const title = document.createElement('h3');
        title.className = "link-title";
        title.textContent = link.title;
        
        contentDiv.appendChild(title);
        
        if (link.description) {
            const desc = document.createElement('p');
            desc.className = "link-desc";
            desc.textContent = link.description;
            contentDiv.appendChild(desc);
        }
        
        a.appendChild(contentDiv);
        
        // Add arrow icon
        const arrowIcon = document.createElement('i');
        arrowIcon.className = "bx bx-right-arrow-alt link-arrow";
        a.appendChild(arrowIcon);
        
        linksContainer.appendChild(a);
    });
});
