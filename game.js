const player = document.querySelector("#bananaman");
const message = document.querySelector("#message");
const scoreText = document.querySelector("#carrots");
const restartButton = document.querySelector("#tryagainbutton");
const flag = document.querySelector(".carrotcake");
const platforms = document.querySelectorAll(".platform");
const coins = document.querySelectorAll(".carrot");
const enemies = document.querySelectorAll(".zombie");

let x = 150;
let y = 300;
let speedY = 0;
let onGround = false;
let score = 0;
let gameOver = false;
let left = false;
let right = false;

document.addEventListener("keydown", function (event) {
    if (event.key === "a") {
        left = true;
    }
    if (event.key === "d") {
        right = true;
    }
    if ((event.key === "w" || event.key === " ") && onGround) {
        speedY = -13;
    }
    event.preventDefault();
});

document.addEventListener("keyup", function (event) {
    if (event.key === "a") {
        left = false;
    }
    if (event.key === "d") {
        right = false;
    }
});

restartButton.addEventListener("click", function () {
    location.reload();
});

function touching(a, b) {
    const r1 = a.getBoundingClientRect();
    const r2 = b.getBoundingClientRect();
    return r1.left < r2.right && r1.right > r2.left && r1.top < r2.bottom && r1.bottom > r2.top;
}

function draw() {
    player.style.left = x + "px";
    player.style.top = y + "px";
}

function update() {
    if (gameOver) {
        return;
    }

    if (left) {
        x = x - 5;
    }
    if (right) {
        x = x + 5;
    }
    speedY = speedY + 0.6;
    y = y + speedY;
    onGround = false;
    draw();

    for (let i = 0; i < platforms.length; i++) {
        const p = platforms[i];
        if (touching(player, p) && speedY > 0 && y + 40 - speedY <= p.offsetTop) {
            y = p.offsetTop - 40;
            speedY = 0;
            onGround = true;
        }
    }
    draw();

    for (let i = 0; i < coins.length; i++) {
        if (touching(player, coins[i]) && coins[i].style.display !== "none") {
            coins[i].style.display = "none";
            score = score + 1;
            scoreText.textContent = "Carrots: " + score;
        }
    }

    for (let i = 0; i < enemies.length; i++) {
        if (touching(player, enemies[i])) {
            message.textContent = "The zombie ate your brains! Press Try Again to Play Again";
            gameOver = true;
        }
    }

    if (y > 450) {
        message.textContent = "You fell into the Abyss! Press Try Again to Play Again";
        gameOver = true;
    }

    if (touching(player, flag)) {
        message.textContent = "You have reached the carrot cake! Press Try Again to Play Again";
        gameOver = true;
    }
}

setInterval(update, 20);