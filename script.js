// LIBRARY MANAGER - G0289
// PHASE 4: ORGANIZE BOOKS

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
let gameStarted = false;
let score = 0;
let level = 1;
let shelfDirection = 1;
let shelfOffset = 0;
let shelfSpeed = 1;
let timer = 60;
let levelCompleted = false;
let lastTimerUpdate = Date.now();
let gameWon = false;

const player = {
	x: 420,
	y: 255,
	width: 35,
	height: 55,
	speed: 4
};

const keys = {};

const books = [
	{ x: 160, y: 170, color: "red", collected: false },
	{ x: 380, y: 170, color: "blue", collected: false },
	{ x: 540, y: 170, color: "green", collected: false }
];

let carriedBook = null;
let requestedBook="red";

document.addEventListener("keydown", (e) => {
	keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
	keys[e.key] = false;
});
// Mobile Touch Controls
document.addEventListener("touchstart", (e) => {
    const touch = e.target.dataset.key;
    if (touch) {
        keys[touch] = true;
    }
});

document.addEventListener("touchend", (e) => {
    const touch = e.target.dataset.key;
    if (touch) {
        keys[touch] = false;
    }
});
function drawLibrary() {
	ctx.fillStyle = "#ead7b7";
	ctx.fillRect(0, 0, 900, 500);
	ctx.fillStyle = "#79502f";
	ctx.fillRect(50, 80, 800, 20);

	// Shelves
	for (let i = 0; i < 3; i++) {
		ctx.fillStyle = "#8b5a2b";
		ctx.fillRect(80 + i * 270 + shelfOffset, 110, 190, 100);
		ctx.fillStyle = "#5c351c";
		ctx.fillRect(80 + i * 270 + shelfOffset, 155, 190, 8);
	}

	// Counter
	ctx.fillStyle = "#a87945";
	ctx.fillRect(350, 350, 200, 50);

	// Visitor
ctx.fillStyle = "#e8a0a0";
ctx.fillRect(700, 260, 35, 55);

// Visitor Request
ctx.fillStyle = "black";
ctx.font = "bold 18px Arial";
ctx.fillText("Wants: " + requestedBook, 660, 245);

	ctx.fillStyle = "black";
	ctx.font = "18px Arial";
	ctx.fillText("LIBRARY", 390, 40);
}

function drawBooks() {
	books.forEach(book => {
		if (true) {
			ctx.fillStyle = book.color;
			ctx.fillRect(book.x + shelfOffset, book.y, 25, 35);
		}
	});
}

function drawPlayer() {
	ctx.fillStyle = "#244c8a";
	ctx.fillRect(player.x, player.y, player.width, player.height);

	ctx.fillStyle = "#f1c27d";
	ctx.fillRect(player.x + 5, player.y - 18, 25, 20);

	if (carriedBook) {
		ctx.fillStyle = carriedBook.color;
		ctx.fillRect(player.x + 40, player.y, 20, 25);
	}
}

function movePlayer() {
	if (keys["ArrowUp"] || keys["w"]) player.y -= player.speed;
	if (keys["ArrowDown"] || keys["s"]) player.y += player.speed;
	if (keys["ArrowLeft"] || keys["a"]) player.x -= player.speed;
	if (keys["ArrowRight"] || keys["d"]) player.x += player.speed;

	player.x = Math.max(0, Math.min(865, player.x));
	player.y = Math.max(100, Math.min(430, player.y));
}

function checkBookCollection() {
	if (carriedBook) return;

	books.forEach(book => {
		if (!book.collected &&
			player.x < book.x + 25 &&
			player.x + player.width > book.x &&
			player.y < book.y + 35 &&
			player.y + player.height > book.y) {

			book.collected = true;
			carriedBook = book;
		}
	});
}

function checkBookDelivery() {
    if (
        carriedBook &&
        player.x < 750 &&
        player.x + player.width > 680 &&
        player.y < 330 &&
        player.y + player.height > 250
    ) {
        if (carriedBook.color === requestedBook) {
            carriedBook = null;
            score += 20;
			if (level === 2 && score >= 50) {
    gameWon = true;
    gameStarted = false;
    alert("CONGRATULATIONS! YOU WON!");
}
            requestedBook = "blue";
			if (score >= 30 && level === 1) {
    level = 2;

books.forEach(book => {
    book.collected = false;
});

carriedBook = null;

timer = 60;
lastTimerUpdate = Date.now();
alert("Level 2 Unlocked!");
}
        }
    }
}
function drawHUD() {
	ctx.fillStyle = "black";
	ctx.font = "20px Arial";
	ctx.fillText("Score: " + score, 20, 35);
	ctx.fillText("Level: " + level, 20, 85);
ctx.fillText("Time: " + timer, 20, 110);

	ctx.font = "15px Arial";
	ctx.fillText(
		carriedBook ? "Carrying: " + carriedBook.color : "Collect a book!",
		20, 60
	);
	if (gameWon) {
    ctx.fillStyle = "green";
    ctx.font = "bold 40px Arial";
    ctx.fillText("YOU WON!", 350, 250);

    ctx.font = "20px Arial";
    ctx.fillText("Congratulations!", 340, 290);
}
}

function gameLoop() {
	if (!gameStarted) return;
	if (Date.now() - lastTimerUpdate >= 1000) {
    timer--;
    lastTimerUpdate = Date.now();
}

if (timer <= 0) {
    gameStarted = false;
    alert("Time Up!");
    return;
}

	movePlayer();
	checkBookCollection();
	checkBookDelivery();
	if (level === 2) {
    shelfOffset += shelfSpeed * shelfDirection;

    if (shelfOffset > 30 || shelfOffset < -30) {
        shelfDirection *= -1;
    }
}

	drawLibrary();
	drawBooks();
	drawPlayer();
	drawHUD();

	requestAnimationFrame(gameLoop);
}

drawLibrary();
drawBooks();
drawPlayer();
drawHUD();
document.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});
startBtn.addEventListener("click", () => {
	if (!gameStarted) {
		gameStarted = true;
		timer = 60;
lastTimerUpdate = Date.now();
		startBtn.textContent = "GAME RUNNING";
		gameLoop();
	}
});
restartBtn.addEventListener("click", () => {
    gameStarted = false;
    gameWon = false;
    score = 0;
    level = 1;
    timer = 60;
    requestedBook = "red";
    carriedBook = null;
    shelfOffset = 0;
    shelfDirection = 1;

    player.x = 420;
    player.y = 255;

    books.forEach(book => {
        book.collected = false;
    });

    lastTimerUpdate = Date.now();
    startBtn.textContent = "START GAME";

    drawLibrary();
    drawBooks();
    drawPlayer();
    drawHUD();
});
