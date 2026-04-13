// script.js
const actionBtn = document.getElementById('action-btn');
const instructionText = document.getElementById('instruction-text');
const infoBubble = document.getElementById('info-bubble');

const seed = document.getElementById('seed');
const stem = document.getElementById('stem');
const leafLeft = document.getElementById('leaf-left');
const leafRight = document.getElementById('leaf-right');
const roots = document.getElementById('roots');
const sun = document.getElementById('sun');
const rainContainer = document.getElementById('rain-container');
const plantContainer = document.querySelector('.plant-container');
const progressSteps = document.querySelectorAll('.progress-step');

let step = 0;

// All the stages of our interaction
const stages = [
    {
        btn: "Plant Seed",
        text: "Every big tree started as a tiny seed.",
        bubble: "Welcome! Click the button below to plant the seed in the rich soil!"
    },
    {
        btn: "Water Plant",
        text: "Seeds need water to wake up!",
        bubble: "Mmm, comfy soil! Now the seed is thirsty. Let's give it some water!",
        action: () => {
            seed.classList.add('visible');
        }
    },
    {
        btn: "Give Sunlight",
        text: "Water helps the seed grow roots and a tiny sprout.",
        bubble: "Yay! Rain! The seed is growing roots to drink from the soil.",
        action: () => {
            createRain();
            // Wait for rain to hit ground before showing sprout
            setTimeout(() => {
                roots.classList.add('visible');
                stem.classList.add('small');
            }, 1000);
        }
    },
    {
        btn: "Watch Water Travel",
        text: "Sunlight gives the plant energy to grow tall!",
        bubble: "The sun is shining bright! Feel the warmth. Our plant is growing leaves!",
        action: () => {
            sun.classList.add('active');
            setTimeout(() => {
                stem.classList.remove('small');
                stem.classList.add('large');
                // Leaves appear safely after stem is out
                setTimeout(() => {
                    leafLeft.classList.add('visible');
                    leafRight.classList.add('visible');
                }, 800);
            }, 500);
        }
    },
    {
        btn: "Make Food! (Photosynthesis)",
        text: "Water travels from the roots, up the stem, into the leaves.",
        bubble: "Look closely! Water is traveling up, up, up like a tiny elevator!",
        action: () => {
            showWaterTravel();
        }
    },
    {
        btn: "Restart",
        text: "Photosynthesis! Leaves mix Water, Sunlight & CO₂ to make Food & Oxygen!",
        bubble: "Magic! ✨ The plant makes sweet sugar to eat and fresh oxygen for us to breathe! This is PHOTOSYNTHESIS!",
        action: () => {
            showPhotosynthesis();
        }
    }
];

// Reusable function to pop up the little explanation bubble
function showInfo(text) {
    infoBubble.textContent = text;
    infoBubble.classList.add('show');
    // Hide bubble automatically after a few seconds
    setTimeout(() => {
        infoBubble.classList.remove('show');
    }, 4500);
}

// Update the progress bar to show the child where they are
function updateProgress() {
    progressSteps.forEach((el, index) => {
        if(index <= step) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}

// Drops blue rain from the top of the container down to the soil
function createRain() {
    for (let i = 0; i < 25; i++) {
        let drop = document.createElement('div');
        drop.classList.add('drop');
        drop.style.left = Math.random() * 100 + '%';
        // Randomize fall delays to make it look organic
        drop.style.animation = `rain-fall 1s linear ${Math.random() * 0.8}s forwards`;
        rainContainer.appendChild(drop);
        
        setTimeout(() => {
            drop.remove();
        }, 2000); // Clean up dom
    }
}

// Renders little blue particles flying up from the root to the leaves
function showWaterTravel() {
    let count = 0;
    let interval = setInterval(() => {
        let particle = document.createElement('div');
        particle.classList.add('water-particle');
        
        particle.style.left = '50%';
        particle.style.bottom = '-40px'; // Near the root area
        particle.style.animation = 'water-flow 2.5s ease-in-out forwards';
        
        plantContainer.appendChild(particle);
        setTimeout(() => particle.remove(), 2500);

        count++;
        if(count > 12) clearInterval(interval);
    }, 200);
}

// Complex visual representation of Photosynthesis: Co2 + Light + Water = Sugar + Oxygen
function showPhotosynthesis() {
    const createLabels = (text, cls, x, y, dur) => {
        let label = document.createElement('div');
        label.classList.add('float-label', cls);
        label.textContent = text;
        label.style.left = x;
        label.style.bottom = y;
        label.style.animationDuration = dur;
        plantContainer.appendChild(label);
        setTimeout(() => label.remove(), parseFloat(dur) * 1000);
    }

    // 1) Show Carbon Dioxide entering
    createLabels("CO₂ (Carbon Dioxide) In 💨", "co2-label", '50%', '130px', '2.5s');
    
    // 2) Wait a bit, then pop out food and oxygen
    setTimeout(() => {
        createLabels("🌿 Makes Sugar (Food) 🍬", "sugar-label", '20%', '90px', '3.5s');
        createLabels("Releases O₂ (Oxygen) 🌬️", "o2-label", '80%', '90px', '3.5s');
        
        // Visual effects for sugar
        for(let i=0; i<8; i++) {
            setTimeout(() => {
                let sugar = document.createElement('div');
                sugar.classList.add('sugar-particle');
                let isLeft = i % 2 === 0;
                sugar.style.left = isLeft ? '10px' : '75px';
                sugar.style.bottom = isLeft ? '50px' : '90px'; // Over left and right leaves
                
                sugar.style.setProperty('--tx', (Math.random()*60 - 30) + 'px');
                sugar.style.setProperty('--ty', (Math.random()*40 - 20) + 'px');
                sugar.style.animation = 'sugar-pop 1.5s ease-out forwards';
                plantContainer.appendChild(sugar);
                setTimeout(() => sugar.remove(), 1500);
            }, i * 300);
        }

        // Visual effects for Oxygen bubbles
        for(let i=0; i<12; i++) {
            setTimeout(() => {
                let o2 = document.createElement('div');
                o2.classList.add('o2-particle');
                let isLeft = i % 2 === 0;
                o2.style.left = isLeft ? '20px' : '80px';
                o2.style.bottom = isLeft ? '60px' : '100px';
                
                o2.style.setProperty('--tx', (Math.random()*40 - 20) + 'px');
                o2.style.animation = 'o2-pop 2s ease-out forwards';
                plantContainer.appendChild(o2);
                setTimeout(() => o2.remove(), 2000);
            }, i * 200);
        }
    }, 1200);
}

// Brings the game back to the start state smoothly
function resetGame() {
    step = 0;
    
    // Remove all visible classes
    seed.classList.remove('visible');
    roots.classList.remove('visible');
    stem.classList.remove('small', 'large');
    leafLeft.classList.remove('visible');
    leafRight.classList.remove('visible');
    sun.classList.remove('active');
    
    updateUI();
}

// Apply the current state to the texts and buttons
function updateUI() {
    let currentStage = stages[step];
    instructionText.textContent = currentStage.text;
    actionBtn.textContent = currentStage.btn;
    updateProgress();
    
    if(step === 0) {
        showInfo(currentStage.bubble);
    }
}

// Button Click Handler
actionBtn.addEventListener('click', () => {
    // If we've reached the end, reset.
    if (step >= stages.length - 1 && actionBtn.textContent === "Restart") {
        resetGame();
        return;
    }

    // Process the current stage action
    let currentStage = stages[step];
    if (currentStage.action) {
        currentStage.action();
    }
    
    // Move to next step's visual state text immediately.
    step++;
    if (step < stages.length) {
        updateUI();
        showInfo(stages[step].bubble); // Show the response bubble for the new state
    }
});

// Start things up
function init() {
    updateUI();
}

init();
