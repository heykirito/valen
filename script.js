// Get elements
const questionPage = document.getElementById('questionPage');
const successPage = document.getElementById('successPage');
const notePage = document.getElementById('notePage');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const noteBtn = document.getElementById('noteBtn');
const subText = document.getElementById('subText');

// Messages for "No" button attempts
const noMessages = [
    'Wait... are you sure? 🤔',
    'Dobara se soch lo 💭',
    'Ye moka phir na milega 😊',
    'Bacccha this is the wrong button 👈',
    'Who said you can choose No 😤',
    'Arre, batau abhi bacccha? 😏'
];

let noClickCount = 0;

// Function to move "No" button
function moveNoButton() {
    if (noClickCount < noMessages.length) {
        // Update message
        subText.textContent = noMessages[noClickCount];
        subText.style.color = '#f5576c';
        subText.style.fontWeight = '600';

        // Add moving class for fixed positioning FIRST
        noBtn.classList.add('moving');

        // Force a reflow to ensure dimensions are calculated correctly
        void noBtn.offsetHeight;

        // Get viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Get button dimensions (after it's been set to fixed position)
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Calculate safe boundaries with padding
        const padding = 20;
        const minX = padding;
        const minY = padding;
        const maxX = window.innerWidth - btnWidth;
        const maxY = window.innerHeight - btnHeight;

        // Debug logging
        console.log('Viewport:', viewportWidth, 'x', viewportHeight);
        console.log('Button size:', btnWidth, 'x', btnHeight);
        console.log('Boundaries - X:', minX, 'to', maxX, '| Y:', minY, 'to', maxY);

        // Clamp to ensure button stays in viewport
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        console.log('Final position:', randomX, randomY);

        // Move button with smooth transition
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;

        noClickCount++;

        // If all messages shown, hide the button
        if (noClickCount >= noMessages.length) {
            setTimeout(() => {
                noBtn.classList.add('hiding');
                subText.textContent = 'Only one choice left now... 😊💕';
                subText.style.color = '#d946ef';

                // Remove button from DOM after animation
                setTimeout(() => {
                    noBtn.style.display = 'none';
                }, 500);
            }, 500);
        }
    }
}

// Event listener for "No" button - only on click
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Also handle touch for mobile devices
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Event listener for "Yes" button
yesBtn.addEventListener('click', () => {
    questionPage.classList.remove('active');
    successPage.classList.add('active');
});

// Event listener for "Note" button
noteBtn.addEventListener('click', () => {
    successPage.classList.remove('active');
    notePage.classList.add('active');
});

// Create additional floating hearts in background
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.textContent = ['💕', '💖', '💗', '💝', '❤️'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.opacity = '0.4';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '0';
    heart.style.animation = `floatHearts ${Math.random() * 5 + 10}s linear`;

    document.body.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 2000);

// Initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingHeart, i * 400);
}

// Heart Trail Cursor Effect
const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
let lastHeartTime = 0;
const heartInterval = 50; // milliseconds between hearts

document.addEventListener('mousemove', (e) => {
    const currentTime = Date.now();

    // Create glitter particles more frequently for continuous trail
    createGlitterParticles(e.pageX, e.pageY);

    // Throttle heart creation
    if (currentTime - lastHeartTime < heartInterval) {
        return;
    }

    lastHeartTime = currentTime;

    // Create heart element
    const heart = document.createElement('div');
    heart.className = 'heart-trail';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // Position at cursor
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';

    // Add slight random offset for variety
    const offsetX = (Math.random() - 0.5) * 20;
    heart.style.transform = `translateX(${offsetX}px)`;

    document.body.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 2000);
});

// Function to create glitter particles
function createGlitterParticles(x, y) {
    // Create 3-5 glitter particles per cursor position
    const particleCount = Math.floor(Math.random() * 3) + 3;

    for (let i = 0; i < particleCount; i++) {
        const glitter = document.createElement('div');
        glitter.className = `glitter-particle variant-${Math.floor(Math.random() * 4)}`;

        // Random offset around cursor position
        const offsetX = (Math.random() - 0.5) * 30;
        const offsetY = (Math.random() - 0.5) * 30;

        glitter.style.left = (x + offsetX) + 'px';
        glitter.style.top = (y + offsetY) + 'px';

        // Random size variation
        const size = Math.random() * 3 + 2;
        glitter.style.width = size + 'px';
        glitter.style.height = size + 'px';

        document.body.appendChild(glitter);

        // Remove after animation
        setTimeout(() => {
            glitter.remove();
        }, 1500);
    }
}

// Also create hearts on touch for mobile
document.addEventListener('touchmove', (e) => {
    const currentTime = Date.now();
    const touch = e.touches[0];

    // Create glitter particles
    createGlitterParticles(touch.pageX, touch.pageY);

    if (currentTime - lastHeartTime < heartInterval) {
        return;
    }

    lastHeartTime = currentTime;

    const heart = document.createElement('div');
    heart.className = 'heart-trail';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = touch.pageX + 'px';
    heart.style.top = touch.pageY + 'px';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 2000);
});
