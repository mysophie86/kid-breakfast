const foods = [
    { name: '粥+菜', icon: '🍚🥬' },
    { name: '青菜鸡蛋汤米面', icon: '🍜🥚' },
    { name: '三文鱼炒饭', icon: '🍣🍚' },
    { name: '桂圆红糖吞蛋', icon: '🍯🥚' },
    { name: '小馄饨', icon: '🥟' },
    { name: '烤饼+燕麦奶', icon: '🥞🥛' },
    { name: '有啥吃啥', icon: '🍽️' },
    { name: '下楼吃', icon: '🚶‍♂️🏪' }
];

const magicButton = document.getElementById('magicButton');
const foodIcon = document.getElementById('foodIcon');
const foodName = document.getElementById('foodName');

let audioContext = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playTone(frequency, duration, type = 'sine') {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playClickSound() {
    initAudio();
    playTone(800, 0.1, 'sine');
    setTimeout(() => playTone(1000, 0.1, 'sine'), 50);
}

function playSuccessSound() {
    initAudio();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
        setTimeout(() => playTone(freq, 0.3, 'triangle'), i * 150);
    });
}

function playSpinSound() {
    initAudio();
    const frequencies = [400, 500, 600, 700, 800, 900, 1000];
    frequencies.forEach((freq, i) => {
        setTimeout(() => playTone(freq, 0.08, 'square'), i * 80);
    });
}

function createConfetti() {
    const confettiEmojis = ['🎉', '🎊', '⭐', '✨', '💖', '🌟', '💫', '🌸'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

let isSpinning = false;

magicButton.addEventListener('click', () => {
    if (isSpinning) return;
    isSpinning = true;
    
    magicButton.classList.add('clicking');
    playClickSound();
    
    setTimeout(() => magicButton.classList.remove('clicking'), 600);
    
    foodIcon.classList.add('spinning');
    playSpinSound();
    
    let spinCount = 0;
    const spinInterval = setInterval(() => {
        const randomFood = foods[Math.floor(Math.random() * foods.length)];
        foodIcon.textContent = randomFood.icon;
        foodName.textContent = randomFood.name;
        spinCount++;
        
        if (spinCount >= 15) {
            clearInterval(spinInterval);
            
            const finalFood = foods[Math.floor(Math.random() * foods.length)];
            foodIcon.classList.remove('spinning');
            foodIcon.classList.add('pop-in');
            foodIcon.textContent = finalFood.icon;
            foodName.textContent = finalFood.name;
            
            setTimeout(() => foodIcon.classList.remove('pop-in'), 500);
            
            createConfetti();
            playSuccessSound();
            
            isSpinning = false;
        }
    }, 100);
});

window.addEventListener('click', initAudio, { once: true });
window.addEventListener('touchstart', initAudio, { once: true });
