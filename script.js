// ========================================
// GRIND - VISUAL RULE TESTS
// ========================================


// ----------------------------------------
// TEST 1: SIGIL SEED
// Same shape every time
// ----------------------------------------

const canvas1 = document.getElementById("canvas1");
const ctx1 = canvas1.getContext("2d");

function drawSigil(ctx, x, y, size) {

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 4;

    // Outer circle
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.stroke();

    // Inner cross
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
}

function test1() {

    ctx1.fillStyle = "#111111";
    ctx1.fillRect(0, 0, canvas1.width, canvas1.height);

    // Always the same position and size
    drawSigil(ctx1, 300, 200, 60);

}

test1();


// ----------------------------------------
// TEST 2: BEHAVIOR RULE
// Move toward mouse
// ----------------------------------------

const canvas2 = document.getElementById("canvas2");
const ctx2 = canvas2.getContext("2d");

let x2 = 300;
let y2 = 200;

let mouseX2 = 300;
let mouseY2 = 200;

canvas2.addEventListener("mousemove", function(event) {

    const rect = canvas2.getBoundingClientRect();

    mouseX2 = event.clientX - rect.left;
    mouseY2 = event.clientY - rect.top;

});

function test2() {

    ctx2.fillStyle = "#111111";
    ctx2.fillRect(0, 0, canvas2.width, canvas2.height);

    // Find direction to mouse
    let dx = mouseX2 - x2;
    let dy = mouseY2 - y2;

    let distance = Math.sqrt(dx * dx + dy * dy);

    // Move toward mouse
    if (distance > 2) {

        x2 += (dx / distance) * 1.5;
        y2 += (dy / distance) * 1.5;

    }

    // Keep the sigil inside the canvas
    x2 = Math.max(60, Math.min(canvas2.width - 60, x2));
    y2 = Math.max(60, Math.min(canvas2.height - 60, y2));

    drawSigil(ctx2, x2, y2, 60);

    requestAnimationFrame(test2);
}

test2();


// ----------------------------------------
// TEST 3: GESTURE LANGUAGE
// Mouse close = pulse
// Click = pulse
// ----------------------------------------

const canvas3 = document.getElementById("canvas3");
const ctx3 = canvas3.getContext("2d");

let x3 = 300;
let y3 = 200;

let mouseX3 = 300;
let mouseY3 = 200;

let pulse = 0;

canvas3.addEventListener("mousemove", function(event) {

    const rect = canvas3.getBoundingClientRect();

    mouseX3 = event.clientX - rect.left;
    mouseY3 = event.clientY - rect.top;

});

canvas3.addEventListener("click", function() {

    pulse = 25;

});

function test3() {

    ctx3.fillStyle = "#111111";
    ctx3.fillRect(0, 0, canvas3.width, canvas3.height);

    // Move toward mouse
    let dx = mouseX3 - x3;
    let dy = mouseY3 - y3;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 2) {

        x3 += (dx / distance) * 1.5;
        y3 += (dy / distance) * 1.5;

    }

    // Keep inside canvas
    x3 = Math.max(60, Math.min(canvas3.width - 60, x3));
    y3 = Math.max(60, Math.min(canvas3.height - 60, y3));

    // Pulse when mouse gets close
    if (distance < 100) {
        pulse = 20;
    }

    // Slowly return to normal size
    if (pulse > 0) {
        pulse -= 0.5;
    }

    let currentSize = 60 + pulse;

    drawSigil(ctx3, x3, y3, currentSize);

    requestAnimationFrame(test3);
}

test3();


// ----------------------------------------
// TEST 4: ATMOSPHERE CONSTRAINT
// Movement trails
// No gradients
// ----------------------------------------

const canvas4 = document.getElementById("canvas4");
const ctx4 = canvas4.getContext("2d");

let x4 = 300;
let y4 = 200;

let mouseX4 = 300;
let mouseY4 = 200;

let trail = [];

canvas4.addEventListener("mousemove", function(event) {

    const rect = canvas4.getBoundingClientRect();

    mouseX4 = event.clientX - rect.left;
    mouseY4 = event.clientY - rect.top;

});

function test4() {

    // Dark background
    ctx4.fillStyle = "#111111";
    ctx4.fillRect(0, 0, canvas4.width, canvas4.height);

    // Move toward mouse
    let dx = mouseX4 - x4;
    let dy = mouseY4 - y4;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 2) {

        x4 += (dx / distance) * 1.5;
        y4 += (dy / distance) * 1.5;

    }

    // Keep inside
    x4 = Math.max(60, Math.min(canvas4.width - 60, x4));
    y4 = Math.max(60, Math.min(canvas4.height - 60, y4));

    // Save previous positions
    trail.push({
        x: x4,
        y: y4
    });

    // Only keep the last 20 positions
    if (trail.length > 20) {
        trail.shift();
    }

    // Draw trail
    for (let i = 0; i < trail.length; i++) {

        let point = trail[i];

        ctx4.strokeStyle = "#FFFFFF";
        ctx4.lineWidth = 2;

        ctx4.beginPath();
        ctx4.arc(point.x, point.y, 60, 0, Math.PI * 2);
        ctx4.stroke();

    }

    // Draw main sigil
    drawSigil(ctx4, x4, y4, 60);

    requestAnimationFrame(test4);
}

test4();