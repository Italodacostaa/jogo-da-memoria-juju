let moves = 0;
let matchedPairs = 0;

const images = [
    'aj1a.jpeg', 'aj1b.jpeg',
    'aj2a.jpeg', 'aj2b.jpeg',
    'aj3a.jpeg', 'aj3b.jpeg',
    'aj4a.jpeg', 'aj4b.jpeg',
    'aj5a.jpeg', 'aj5b.jpeg',
    'aj6a.jpeg', 'aj6b.jpeg',
    'aj7a.jpeg', 'aj7b.jpeg'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');

const totalPairs = images.length / 2;

// ================== EMBARALHAR ==================
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// ================== CRIAR TABULEIRO ==================
function createBoard() {
    gameBoard.innerHTML = '';
    const shuffledImages = shuffle([...images]);

    shuffledImages.forEach(image => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.image = image.replace(/[ab]\.jpeg$/, ''); // base para comparar pares

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front"></div>
                <div class="card-back" style="background-image: url('assets/${image}')"></div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

// ================== VIRAR CARTA ==================
function flipCard(card) {
    if (lockBoard) return;
    if (card === firstCard) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;
    movesDisplay.textContent = moves;

    checkForMatch();
}

// ================== VERIFICAR PAR ==================
function checkForMatch() {
    const isMatch = firstCard.dataset.image === secondCard.dataset.image;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

// ================== ACERTOU ==================
function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');

    matchedPairs++;

    setTimeout(() => {
        firstCard.classList.add('hidden');
        secondCard.classList.add('hidden');
    }, 300);

    resetTurn();

    if (matchedPairs === totalPairs) {
    setTimeout(() => {
        showWinScreen();
        winSound.play();
        startConfetti();
    }, 600);
}

}
// ================== ERROU ==================
function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetTurn();
    }, 900);
}

// ================== RESETAR TURNO ==================
function resetTurn() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

// ================== TELA DE VITÓRIA ==================
const winScreen = document.getElementById('winScreen');
const restartBtn = document.getElementById('restartBtn');

function showWinScreen() {
    winScreen.classList.remove('hidden');
}

restartBtn.addEventListener('click', () => {
    location.reload();
});

// ================= Som e confete ==================
const winSound = document.getElementById('winSound');
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let confettiParticles = [];

function createConfetti() {
    confettiParticles = [];
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            tilt: Math.random() * 10 - 10
        });
    }
}

function drawConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
    });

    updateConfetti();
}

function updateConfetti() {
    confettiParticles.forEach(p => {
        p.y += p.d * 0.5;
        p.x += Math.sin(p.tilt);

        if (p.y > confettiCanvas.height) {
            p.y = -10;
            p.x = Math.random() * confettiCanvas.width;
        }
    });
}

function startConfetti() {
    createConfetti();
    setInterval(drawConfetti, 20);
}


// ================== REINICIAR ==================
function restartGame() {
    moves = 0;
    matchedPairs = 0;
    movesDisplay.textContent = 0;

    const victoryScreen = document.getElementById('victoryScreen');
    victoryScreen.classList.remove('show');

    resetTurn();
    createBoard();
}

// ================== INICIAR ==================
createBoard();
