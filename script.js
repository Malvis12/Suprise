// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA4PCI0PTYYoI6TYAixCE5FnrZif7YzOrc",
    authDomain: "birthday-60a39.firebaseapp.com",
    projectId: "birthday-60a39",
    storageBucket: "birthday-60a39.firebasestorage.app",
    messagingSenderId: "429356883075",
    appId: "1:429356883075:web:72f873b2c3444a0fc1cfb6",
    measurementId: "G-RQ0QHR55XC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Get DOM elements
const letterForm = document.getElementById('letterForm');
const nameInput = document.getElementById('name');
const letterInput = document.getElementById('letter');
const submitBtn = document.getElementById('submitBtn');
const nameError = document.getElementById('nameError');
const letterError = document.getElementById('letterError');
const successMessage = document.getElementById('successMessage');
const newLetterBtn = document.getElementById('newLetterBtn');
const envelopeContainer = document.getElementById('envelopeContainer');

let isSubmitting = false;

// Form submission
letterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    // Clear previous errors
    clearErrors();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    isSubmitting = true;
    await submitLetter();
});

// Form validation
function validateForm() {
    let isValid = true;
    
    const name = nameInput.value.trim();
    const letter = letterInput.value.trim();
    
    if (!name) {
        showError(nameError, 'Please enter your name');
        isValid = false;
    }
    
    if (!letter) {
        showError(letterError, 'Please write your letter');
        isValid = false;
    }
    
    if (letter.length < 10) {
        showError(letterError, 'Your letter should be at least 10 characters long');
        isValid = false;
    }
    
    return isValid;
}

function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

function clearErrors() {
    nameError.textContent = '';
    nameError.classList.remove('show');
    letterError.textContent = '';
    letterError.classList.remove('show');
}

// Show loading state
function showLoading() {
    submitBtn.disabled = true;
    document.querySelector('.btn-text').style.display = 'none';
    document.querySelector('.btn-loader').style.display = 'flex';
}

function hideLoading() {
    submitBtn.disabled = false;
    document.querySelector('.btn-text').style.display = 'inline';
    document.querySelector('.btn-loader').style.display = 'none';
}

// Submit letter to Firestore
async function submitLetter() {
    try {
        showLoading();
        
        const name = nameInput.value.trim();
        const letter = letterInput.value.trim();
        
        // Call Firebase function to save the letter
        await saveLetterToFirestore(name, letter);
        
        // Trigger animation
        await playEnvelopeAnimation();
        
        // Show success message and reset form
        letterForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Trigger confetti celebration
        triggerConfetti();
        
        // Reset form
        letterForm.reset();
        
    } catch (error) {
        console.error('Error submitting letter:', error);
        showError(letterError, 'Failed to submit letter. Please try again.');
        hideLoading();
        isSubmitting = false;
    }
}

// Save to Firestore
async function saveLetterToFirestore(name, letter) {
    try {
        // Check if Firestore is available
        if (!db) {
            throw new Error('Firestore not initialized. Please check your Firebase configuration.');
        }
        
        const docRef = await addDoc(collection(db, 'birthday_letters'), {
            name: name,
            letter: letter,
            timestamp: serverTimestamp()
        });
        
        console.log('Letter saved with ID:', docRef.id);
        return docRef.id;
        
    } catch (error) {
        console.error('Firestore error:', error);
        throw new Error('Could not save letter to database: ' + error.message);
    }
}

// Envelope animation
function playEnvelopeAnimation() {
    return new Promise((resolve) => {
        // Create paper element
        const paper = document.createElement('div');
        paper.className = 'paper';
        envelopeContainer.appendChild(paper);
        
        // Create particles for confetti effect
        const particleCount = 12;
        const particles = [];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.width = Math.random() * 6 + 3 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = Math.random() > 0.5 ? 'var(--primary-blue)' : 'var(--light-blue)';
            particle.style.borderRadius = '50%';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.opacity = '0.8';
            
            // Random trajectory
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 150 + Math.random() * 100;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            
            envelopeContainer.appendChild(particle);
            particles.push(particle);
        }
        
        // Wait for element to be rendered
        setTimeout(() => {
            // Phase 1: Fold the paper with depth effect
            paper.style.animation = 'foldPaper 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
            
            // Animate particles after 0.6s
            setTimeout(() => {
                particles.forEach(particle => {
                    particle.style.animation = 'particleBurst 0.8s ease-out forwards';
                });
            }, 600);
            
            // Phase 2: Letter becomes envelope and flies away (1.2-3.5s)
            setTimeout(() => {
                paper.style.animation = 'paperFly 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                
                // Clean up and resolve after animation
                setTimeout(() => {
                    if (envelopeContainer.contains(paper)) {
                        envelopeContainer.removeChild(paper);
                    }
                    particles.forEach(p => {
                        if (envelopeContainer.contains(p)) {
                            envelopeContainer.removeChild(p);
                        }
                    });
                    hideLoading();
                    isSubmitting = false;
                    resolve();
                }, 2200);
            }, 1200);
        }, 10);
    });
}

// New letter button
newLetterBtn.addEventListener('click', () => {
    successMessage.style.display = 'none';
    letterForm.style.display = 'flex';
    letterForm.reset();
    nameInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Confetti celebration effect
function triggerConfetti() {
    const confettiCount = 80;
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    document.body.appendChild(confettiContainer);
    
    const colors = ['blue', 'light-blue', 'accent'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = `confetti ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        const size = Math.random() * 8 + 4;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        const startX = Math.random() * window.innerWidth;
        confetti.style.left = startX + 'px';
        confetti.style.top = '-10px';
        
        const endX = (Math.random() - 0.5) * 600;
        const endY = window.innerHeight + 100;
        const duration = Math.random() * 2 + 2.5;
        const delay = Math.random() * 0.5;
        const rotation = Math.random() * 720;
        
        confetti.style.setProperty('--tx', endX + 'px');
        confetti.style.setProperty('--ty', endY + 'px');
        confetti.style.setProperty('--duration', duration + 's');
        confetti.style.setProperty('--delay', delay + 's');
        confetti.style.setProperty('--rotation', rotation + 'deg');
        
        confetti.style.animation = `confettiFloat var(--duration) ease-in forwards`;
        confetti.style.animationDelay = `var(--delay)`;
        
        confettiContainer.appendChild(confetti);
    }
    
    // Remove confetti container after animation completes
    setTimeout(() => {
        if (confettiContainer.parentNode) {
            confettiContainer.parentNode.removeChild(confettiContainer);
        }
    }, 5000);
}

// Optional: Focus effects
nameInput.addEventListener('focus', clearErrors);
letterInput.addEventListener('focus', clearErrors);

// Character count for textarea (optional enhancement)
letterInput.addEventListener('input', () => {
    if (letterInput.value.trim().length > 0) {
        letterError.classList.remove('show');
    }
});

nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) {
        nameError.classList.remove('show');
    }
});
