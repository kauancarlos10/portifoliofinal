
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function toggleTheme() {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', toggleTheme);


const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark');
    themeToggle.textContent = '☀️';
}


const typed = new Typed('#typed-text', {
    strings: ['Desenvolvedor Web', 'Criador de Soluções', 'Apaixonado por Código'],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
});


const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));


document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});


const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.btn-modal').forEach(btn => {
    btn.addEventListener('click', function() {
        const project = this.getAttribute('data-project');
        
        const projects = {
            1: { title: 'Projeto 1', desc: 'file:///H:/front%20end/SiteBitMap/index.html' },
            2: { title: 'Projeto 2', desc: 'https://kauancarlos10.github.io/projetosite/index.html' }
        };
        modalTitle.textContent = projects[project].title;
        modalDescription.textContent = projects[project].desc;
        modal.style.display = 'block';
    });
});

closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});


Inputmask("(99) 99999-9999").mask("#telefone");
Inputmask({ alias: "email" }).mask("#email");


document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    alert('Mensagem enviada! (Simulação)');
    this.reset();
});