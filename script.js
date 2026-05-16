// 1. Typing Animation
const words = ["Full-Stack Developer", "Problem Solver", "Tech Enthusiast", "Innovative Thinker"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    let displayText = isDeleting ? 
        currentWord.substring(0, charIndex - 1) : 
        currentWord.substring(0, charIndex + 1);
    
    document.getElementById('typing-text').textContent = displayText;
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
        return;
    }
    
    charIndex += isDeleting ? -1 : 1;
    setTimeout(typeEffect, 100);
}
typeEffect();

// 2. 3D Background Animation
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('bg-canvas').appendChild(renderer.domElement);

const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshBasicMaterial({ color: 0x4ecdc4, wireframe: true });
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

camera.position.z = 3;

function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.01;
    torusKnot.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();

// 3. Dark/Light Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});
document.body.classList.add('dark');

// 4. Fetch Projects from Backend + Filtering
async function loadProjects(filter = 'all') {
    try {
        const response = await fetch('http://localhost:5000/api/projects');
        const projects = await response.json();
        
        const container = document.getElementById('projects-list');
        container.innerHTML = '';
        
        const filtered = filter === 'all' ? projects : projects.filter(p => p.tech.includes(filter));
        
        if (filtered.length === 0) {
            container.innerHTML = '<div class="loading">No projects found 😢</div>';
            return;
        }
        
        filtered.forEach(project => {
            container.innerHTML += `
                <div class="project-card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <small>🛠️ ${project.tech}</small>
                </div>
            `;
        });
    } catch (error) {
        console.log('Backend not running yet');
        document.getElementById('projects-list').innerHTML = `
            <div class="project-card">Sample Project 1 - Coming Soon</div>
            <div class="project-card">Sample Project 2 - Coming Soon</div>
        `;
    }
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        loadProjects(btn.dataset.filter);
    });
});

loadProjects();

// 5. Chatbot (Simple AI responses)
const chatbot = document.querySelector('.chatbot-container');
const chatHeader = document.querySelector('.chatbot-header');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.querySelector('.chatbot-messages');

// Toggle chatbot
chatHeader.addEventListener('click', () => {
    chatbot.classList.toggle('active');
});
chatbot.classList.add('active'); // Show by default

function addMessage(text, isUser = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = isUser ? 'user-message' : 'bot-message';
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botResponse(question) {
    const q = question.toLowerCase();
    if (q.includes('skill') || q.includes('tech')) {
        return "I know HTML, CSS, JavaScript, React, Node.js, MongoDB, and more! 🚀";
    } else if (q.includes('project')) {
        return "Check out my projects section above! I've built cool full-stack apps 💻";
    } else if (q.includes('experience')) {
        return "Currently a full-stack intern at Thiranex, building real-world projects!";
    } else if (q.includes('hello') || q.includes('hi')) {
        return "Hey there! Thanks for visiting my portfolio ✨";
    } else {
        return "Great question! Check my projects or skills section, or email me directly! 📧";
    }
}

chatSend.addEventListener('click', () => {
    const question = chatInput.value.trim();
    if (!question) return;
    
    addMessage(question, true);
    chatInput.value = '';
    
    setTimeout(() => {
        const answer = botResponse(question);
        addMessage(answer);
    }, 500);
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') chatSend.click();
});

// 6. Contact Form (using EmailJS - sign up for free at emailjs.com)
// For now, just show a success message
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Sending...';
    status.style.color = '#4ecdc4';
    
    // Simulate sending (replace with actual EmailJS later)
    setTimeout(() => {
        status.textContent = '✅ Message sent! I\'ll get back to you soon.';
        document.getElementById('contact-form').reset();
        setTimeout(() => status.textContent = '', 3000);
    }, 1000);
});

// 7. Smooth Scroll for Navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// 8. GitHub Activity Feed (Optional - fetches actual repos)
async function fetchGitHubRepos() {
    const username = 'your-github-username'; // Change this!
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos`);
        const repos = await response.json();
        // You can display these alongside your projects
        console.log('GitHub repos:', repos.slice(0, 3));
    } catch (error) {
        console.log('GitHub API limited');
    }
}
fetchGitHubRepos();