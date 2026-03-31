document.addEventListener('DOMContentLoaded', () => {
    
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    const heroBtn = document.getElementById('heroBtn');
    heroBtn.addEventListener('click', () => {
        document.getElementById('calculate').scrollIntoView({ behavior: 'smooth' });
    });

    const collegeToggle = document.getElementById('collegeToggle');
    const collegeGrid = document.getElementById('collegeGrid');

    collegeToggle.addEventListener('click', () => {
        if (collegeGrid.style.display === 'grid') {
            collegeGrid.style.display = 'none';
        } else {
            collegeGrid.style.display = 'grid';
        }
    });

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    
    const revealSections = () => {
        const sections = document.querySelectorAll('.reveal');
        sections.forEach(sec => {
            const windowHeight = window.innerHeight;
            const revealTop = sec.getBoundingClientRect().top;
            if (revealTop < windowHeight - 100) {
                sec.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealSections);
    revealSections(); // Initial check

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });

});
