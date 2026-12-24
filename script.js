/* =====================================================
   PHYSIX 3D - COMPLETE ANIMATED SIMULATION ENGINE
   All topics have moving objects + live calculations
   ===================================================== */

const chapters = [
    {
        id: "motion",
        name: "Motion",
        icon: "🚀",
        description: "Explore speed, velocity, acceleration and free fall.",
        topics: [
            {
                id: "speed", name: "Speed & Time", icon: "⏱️",
                description: "Study the relationship between distance, speed and time.",
                formula: "Speed = Distance ÷ Time",
                concept: "Speed tells us how much distance an object covers in a given time. Its SI unit is metre per second (m/s).",
                controls: [
                    { id: "distance", label: "Distance", unit: "m", min: 1, max: 500, value: 100 },
                    { id: "time", label: "Time", unit: "s", min: 1, max: 100, value: 10 }
                ]
            },
            {
                id: "velocity", name: "Velocity", icon: "➡️",
                description: "Understand speed in a particular direction.",
                formula: "Velocity = Displacement ÷ Time",
                concept: "Velocity is the rate of change of displacement. It has both magnitude and direction.",
                controls: [
                    { id: "displacement", label: "Displacement", unit: "m", min: -200, max: 200, value: 100 },
                    { id: "time", label: "Time", unit: "s", min: 1, max: 100, value: 10 }
                ]
            },
            {
                id: "acceleration", name: "Acceleration", icon: "⚡",
                description: "See how velocity changes with time.",
                formula: "a = (v - u) ÷ t",
                concept: "Acceleration is the rate of change of velocity with time. Its SI unit is m/s².",
                controls: [
                    { id: "initial", label: "Initial velocity (u)", unit: "m/s", min: 0, max: 100, value: 10 },
                    { id: "final", label: "Final velocity (v)", unit: "m/s", min: 0, max: 150, value: 30 },
                    { id: "time", label: "Time", unit: "s", min: 1, max: 50, value: 5 }
                ]
            },
            {
                id: "freefall", name: "Free Fall", icon: "🍎",
                description: "Explore the motion of an object falling under gravity.",
                formula: "s = ½gt²",
                concept: "During free fall, an object accelerates due to gravity. Near Earth's surface, g is approximately 9.8 m/s².",
                controls: [
                    { id: "time", label: "Falling time", unit: "s", min: 1, max: 10, value: 3 },
                    { id: "gravity", label: "Gravity", unit: "m/s²", min: 1, max: 20, value: 9.8, step: 0.1 }
                ]
            }
        ]
    },
    {
        id: "force",
        name: "Force & Laws of Motion",
        icon: "🧲",
        description: "Discover Newton's laws and the effects of force.",
        topics: [
            {
                id: "newton1", name: "Newton's First Law", icon: "📦",
                description: "Explore inertia and the state of motion.",
                formula: "Net Force = 0 → No acceleration",
                concept: "An object remains at rest or continues moving uniformly in a straight line unless acted upon by an external unbalanced force.",
                controls: [
                    { id: "force", label: "Applied force", unit: "N", min: 0, max: 100, value: 0 },
                    { id: "friction", label: "Opposing force", unit: "N", min: 0, max: 100, value: 0 }
                ]
            },
            {
                id: "newton2", name: "Newton's Second Law", icon: "💥",
                description: "Calculate force, mass and acceleration.",
                formula: "F = m × a",
                concept: "The acceleration produced in an object is directly proportional to the net force and inversely proportional to its mass.",
                controls: [
                    { id: "mass", label: "Mass", unit: "kg", min: 1, max: 100, value: 10 },
                    { id: "force", label: "Net force", unit: "N", min: 0, max: 500, value: 50 }
                ]
            },
            {
                id: "newton3", name: "Newton's Third Law", icon: "🚀",
                description: "Understand action and reaction forces.",
                formula: "Action = − Reaction",
                concept: "For every action, there is an equal and opposite reaction. These forces act on two different objects.",
                controls: [
                    { id: "force", label: "Action force", unit: "N", min: 1, max: 500, value: 100 }
                ]
            }
        ]
    },
    {
        id: "energy",
        name: "Work & Energy",
        icon: "🔋",
        description: "Learn about work done, kinetic energy and potential energy.",
        topics: [
            {
                id: "work", name: "Work Done", icon: "🏋️",
                description: "Calculate work done by a force.",
                formula: "W = F × s",
                concept: "Work is done when a force causes displacement in the direction of the force. Its SI unit is joule (J).",
                controls: [
                    { id: "force", label: "Applied force", unit: "N", min: 0, max: 500, value: 50 },
                    { id: "distance", label: "Displacement", unit: "m", min: 0, max: 100, value: 10 }
                ]
            },
            {
                id: "energy", name: "Kinetic Energy", icon: "⚡",
                description: "Explore energy due to motion.",
                formula: "KE = ½mv²",
                concept: "Kinetic energy is the energy possessed by an object due to its motion.",
                controls: [
                    { id: "mass", label: "Mass", unit: "kg", min: 1, max: 100, value: 10 },
                    { id: "velocity", label: "Velocity", unit: "m/s", min: 0, max: 100, value: 10 }
                ]
            },
            {
                id: "potential", name: "Potential Energy", icon: "⛰️",
                description: "Explore gravitational potential energy.",
                formula: "PE = mgh",
                concept: "Gravitational potential energy is the energy possessed by an object due to its position or height above a reference level.",
                controls: [
                    { id: "mass", label: "Mass", unit: "kg", min: 1, max: 100, value: 10 },
                    { id: "height", label: "Height", unit: "m", min: 0, max: 100, value: 10 },
                    { id: "gravity", label: "Gravity", unit: "m/s²", min: 1, max: 20, value: 9.8, step: 0.1 }
                ]
            }
        ]
    },
    {
        id: "light",
        name: "Reflection of Light",
        icon: "🔦",
        description: "Explore image formation by spherical mirrors.",
        topics: [
            {
                id: "concave", name: "Concave Mirror", icon: "🔍",
                description: "Explore image formation by a concave mirror.",
                formula: "1/f = 1/v + 1/u",
                concept: "A concave mirror has its reflecting surface curved inwards. It can form real or virtual images depending on the object's position.",
                controls: [
                    { id: "object", label: "Object distance (u)", unit: "cm", min: 5, max: 100, value: 30 },
                    { id: "focal", label: "Focal length (f)", unit: "cm", min: 5, max: 50, value: 15 }
                ]
            },
            {
                id: "convex", name: "Convex Mirror", icon: "🪞",
                description: "Explore image formation by a convex mirror.",
                formula: "1/f = 1/v + 1/u",
                concept: "A convex mirror always forms a virtual, erect and diminished image for a real object.",
                controls: [
                    { id: "object", label: "Object distance (u)", unit: "cm", min: 5, max: 100, value: 30 },
                    { id: "focal", label: "Focal length (f)", unit: "cm", min: 5, max: 50, value: 15 }
                ]
            }
        ]
    },
    {
        id: "sound",
        name: "Sound & Echo",
        icon: "🔊",
        description: "Understand sound waves, reflection and echoes.",
        topics: [
            {
                id: "echo", name: "Sound & Echo", icon: "〰️",
                description: "Calculate the distance of a reflecting surface using an echo.",
                formula: "Distance = (Speed × Time) ÷ 2",
                concept: "An echo is a reflected sound heard separately from the original sound. Sound travels to the reflecting surface and back, so the total distance is divided by two.",
                controls: [
                    { id: "speed", label: "Speed of sound", unit: "m/s", min: 300, max: 360, value: 340 },
                    { id: "time", label: "Echo time", unit: "s", min: 0.1, max: 5, value: 1, step: 0.1 }
                ]
            }
        ]
    }
];


/* =====================================================
   GLOBAL VARIABLES
   ===================================================== */

let currentChapter = null;
let currentTopic = null;
let animationFrame = null;
let animationTime = 0;
let lastFrameTime = 0;
let animationRunning = false;


/* =====================================================
   SCREEN NAVIGATION
   ===================================================== */

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const screen = document.getElementById(screenId);
    if (screen) screen.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
    stopAnimation();
    showScreen("homeScreen");
}

function showChapters() {
    stopAnimation();
    renderChapters();
    showScreen("chapterScreen");
}

function backToTopics() {
    stopAnimation();
    showScreen("topicScreen");
}


/* =====================================================
   CHAPTERS AND TOPICS
   ===================================================== */

function renderChapters() {
    const grid = document.getElementById("chapterGrid");
    if (!grid) return;

    grid.innerHTML = chapters.map(chapter => `
        <div class="chapter-card" onclick="openChapter('${chapter.id}')">
            <div class="card-icon">${chapter.icon}</div>
            <h2>${chapter.name}</h2>
            <p>${chapter.description}</p>
            <div class="card-arrow">Explore chapter →</div>
        </div>
    `).join("");
}

function openChapter(chapterId) {
    currentChapter = chapters.find(chapter => chapter.id === chapterId);
    if (!currentChapter) return;

    document.getElementById("topicHeading").innerHTML =
        `${currentChapter.name} <span>Topics</span>`;

    document.getElementById("topicDescription").textContent =
        currentChapter.description;

    renderTopics();
    showScreen("topicScreen");
}

function renderTopics() {
    const grid = document.getElementById("topicGrid");
    if (!grid || !currentChapter) return;

    grid.innerHTML = currentChapter.topics.map(topic => `
        <div class="topic-card" onclick="openSimulation('${topic.id}')">
            <div class="card-icon">${topic.icon}</div>
            <h2>${topic.name}</h2>
            <p>${topic.description}</p>
            <div class="card-arrow">Start experiment →</div>
        </div>
    `).join("");
}


/* =====================================================
   OPEN SIMULATION
   ===================================================== */

function openSimulation(topicId) {
    stopAnimation();
    animationTime = 0;

    currentTopic = currentChapter.topics.find(topic => topic.id === topicId);
    if (!currentTopic) return;

    document.getElementById("simulationTitle").textContent = currentTopic.name;
    document.getElementById("simulationDescription").textContent = currentTopic.description;
    document.getElementById("conceptText").textContent = currentTopic.concept;
    document.getElementById("formulaText").textContent = currentTopic.formula;

    document.getElementById("resultArea").innerHTML =
        "<p>Change the values and click Run Simulation to see the results.</p>";

    createControls();
    showScreen("simulationScreen");
    resizeCanvas();
    drawSimulation();
    startAnimation();
}


/* =====================================================
   NUMBER INPUT CONTROLS
   ===================================================== */

function createControls() {
    const area = document.getElementById("controlArea");
    if (!area || !currentTopic) return;

    area.innerHTML = currentTopic.controls.map(control => `
        <div class="control-group">
            <label for="${control.id}">
                ${control.label}
                <span class="value-display" id="${control.id}Value">
                    ${control.value} ${control.unit}
                </span>
            </label>

            <input
                type="number"
                id="${control.id}"
                min="${control.min}"
                max="${control.max}"
                step="${control.step || 1}"
                value="${control.value}"
                oninput="updateControl('${control.id}', '${control.unit}')"
                style="
                    width:100%;
                    padding:12px;
                    margin-top:10px;
                    border:2px solid #00e5ff;
                    border-radius:10px;
                    background:#111c32;
                    color:white;
                    font-size:17px;
                    outline:none;
                "
            >
        </div>
    `).join("");
}

function getValue(id, fallback = 0) {
    const element = document.getElementById(id);
    if (!element || element.value.trim() === "") return fallback;

    const value = Number(element.value);
    return Number.isFinite(value) ? value : fallback;
}

function updateControl(id, unit) {
    const input = document.getElementById(id);
    const display = document.getElementById(id + "Value");

    if (!input || !display) return;

    if (input.value.trim() === "") {
        display.textContent = "Enter a value";
        drawSimulation();
        return;
    }

    const value = Number(input.value);

    if (!Number.isFinite(value)) {
        display.textContent = "Invalid value";
        return;
    }

    display.textContent = value + " " + unit;
    drawSimulation();
}/* =====================================================
   CANVAS SETUP
   ===================================================== */

function getCanvas() {
    const canvas = document.getElementById("simulationCanvas");
    if (!canvas) return null;

    const ctx = canvas.getContext("2d");

    if (!canvas.width || !canvas.height) {
        canvas.width = 900;
        canvas.height = 400;
    }

    return {
        canvas,
        ctx,
        width: canvas.width,
        height: canvas.height
    };
}


/* =====================================================
   GET ALL INPUT VALUES
   ===================================================== */

function getControls() {
    if (!currentTopic) return {};

    const values = {};

    currentTopic.controls.forEach(control => {
        values[control.id] = getValue(control.id, control.value);
    });

    return values;
}


/* =====================================================
   CANVAS DRAWING HELPERS
   ===================================================== */

function clearCanvas(ctx, w, h) {
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, "#101b32");
    gradient.addColorStop(1, "#07101f");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(100,180,255,0.07)";
    ctx.lineWidth = 1;

    for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
    }

    for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
    }
}

function text(ctx, value, x, y, color = "#ffffff", size = 16, align = "left") {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `600 ${size}px Arial`;
    ctx.textAlign = align;
    ctx.fillText(String(value), x, y);
    ctx.restore();
}

function line(ctx, x1, y1, x2, y2, color = "#ffffff", width = 2, dash = []) {
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
}

function circle(ctx, x, y, radius, fill, stroke = null) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();

    if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    ctx.restore();
}

function arrow(ctx, x1, y1, x2, y2, color = "#4ade80", width = 3) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 12;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
        x2 - head * Math.cos(angle - Math.PI / 6),
        y2 - head * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
        x2 - head * Math.cos(angle + Math.PI / 6),
        y2 - head * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

function drawGround(ctx, y, w) {
    line(ctx, 25, y, w - 25, y, "#94a3b8", 3);

    for (let x = 30; x < w; x += 25) {
        line(ctx, x, y, x - 8, y + 9, "#64748b", 1);
    }
}

function drawBlock(ctx, x, y, size = 55, color = "#0ea5e9") {
    ctx.save();

    const gradient = ctx.createLinearGradient(
        x - size / 2, y - size / 2,
        x + size / 2, y + size / 2
    );

    gradient.addColorStop(0, "#bae6fd");
    gradient.addColorStop(0.4, color);
    gradient.addColorStop(1, "#1e3a8a");

    ctx.fillStyle = gradient;
    ctx.strokeStyle = "#7dd3fc";
    ctx.lineWidth = 2;

    ctx.fillRect(x - size / 2, y - size / 2, size, size);
    ctx.strokeRect(x - size / 2, y - size / 2, size, size);

    ctx.restore();
}

function drawBall(ctx, x, y, radius = 20, color = "#f97316") {
    ctx.save();

    const gradient = ctx.createRadialGradient(
        x - radius / 3,
        y - radius / 3,
        2,
        x,
        y,
        radius
    );

    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.3, color);
    gradient.addColorStop(1, "#172554");

    circle(ctx, x, y, radius, gradient, "#bae6fd");

    ctx.restore();
}

function drawCar(ctx, x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(12, -23);
    ctx.lineTo(35, -40);
    ctx.lineTo(78, -40);
    ctx.lineTo(100, -18);
    ctx.lineTo(115, -12);
    ctx.lineTo(115, 3);
    ctx.lineTo(0, 3);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(39, -34, 23, 15);
    ctx.fillRect(67, -34, 23, 15);

    [25, 88].forEach(position => {
        circle(ctx, position, 5, 12, "#111827");
        circle(ctx, position, 5, 5, "#cbd5e1");
    });

    ctx.fillStyle = "#fde68a";
    ctx.fillRect(108, -12, 7, 7);

    ctx.restore();
}


/* =====================================================
   ANIMATION ENGINE
   ===================================================== */

function startAnimation() {
    stopAnimation();

    animationRunning = true;
    lastFrameTime = 0;

    function animate(timestamp) {
        if (!animationRunning) return;

        if (!lastFrameTime) lastFrameTime = timestamp;

        const delta = Math.min(
            (timestamp - lastFrameTime) / 1000,
            0.05
        );

        lastFrameTime = timestamp;
        animationTime += delta;

        drawSimulation();

        animationFrame = requestAnimationFrame(animate);
    }

    animationFrame = requestAnimationFrame(animate);
}

function stopAnimation() {
    animationRunning = false;

    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }
}

function resizeCanvas() {
    const canvas = document.getElementById("simulationCanvas");
    if (!canvas) return;

    const width = canvas.clientWidth || 900;

    canvas.width = Math.max(500, Math.min(width, 1100));
    canvas.height = 400;
}


/* =====================================================
   MAIN SIMULATION DRAWER
   ===================================================== */

function drawSimulation() {
    if (!currentTopic) return;

    const data = getCanvas();
    if (!data) return;

    const { ctx, width, height } = data;
    const v = getControls();

    clearCanvas(ctx, width, height);

    switch (currentTopic.id) {
        case "speed":
            drawSpeed(ctx, width, height, v);
            break;

        case "velocity":
            drawVelocity(ctx, width, height, v);
            break;

        case "acceleration":
            drawAcceleration(ctx, width, height, v);
            break;

        case "freefall":
            drawFreeFall(ctx, width, height, v);
            break;

        case "newton1":
            drawNewton1(ctx, width, height, v);
            break;

        case "newton2":
            drawNewton2(ctx, width, height, v);
            break;

        case "newton3":
            drawNewton3(ctx, width, height, v);
            break;

        case "work":
            drawWork(ctx, width, height, v);
            break;

        case "energy":
            drawKinetic(ctx, width, height, v);
            break;

        case "potential":
            drawPotential(ctx, width, height, v);
            break;

        case "concave":
        case "convex":
            drawMirror(ctx, width, height, v);
            break;

        case "echo":
            drawEcho(ctx, width, height, v);
            break;
    }
}


/* =====================================================
   1. SPEED - MOVING CAR
   ===================================================== */

function drawSpeed(ctx, w, h, v) {
    text(ctx, "SPEED - MOVING CAR", 35, 42, "#00e5ff", 22);

    const roadY = 285;

    ctx.fillStyle = "#26364f";
    ctx.fillRect(25, 220, w - 50, 105);

    line(ctx, 30, roadY, w - 30, roadY, "#ffffff", 3);

    for (let x = 30; x < w; x += 90) {
        line(ctx, x, roadY, x + 42, roadY, "#facc15", 4);
    }

    const speed = v.distance / Math.max(v.time, 0.01);
    const carX = 35 + (
        (animationTime * (30 + speed * 4)) % (w - 180)
    );

    drawCar(ctx, carX, roadY - 8, 1.05);

    arrow(ctx, 70, 145, 260, 145, "#00e5ff", 4);

    text(ctx, "Direction of motion", 80, 125, "#7dd3fc", 15);
    text(ctx, `Distance: ${v.distance} m`, 35, 75);
    text(ctx, `Time: ${v.time} s`, 35, 102);
    text(ctx, `Speed: ${speed.toFixed(2)} m/s`, 35, 180, "#4ade80", 20);

    text(
        ctx,
        "CAR MOVING ON A STRAIGHT ROAD",
        w / 2,
        370,
        "#cbd5e1",
        15,
        "center"
    );
}


/* =====================================================
   2. VELOCITY - DIRECTION OF MOTION
   ===================================================== */

function drawVelocity(ctx, w, h, v) {
    text(ctx, "VELOCITY - DIRECTION OF MOTION", 35, 42, "#00e5ff", 21);

    const center = w / 2;
    const y = 220;
    const displacement = v.displacement;
    const velocity = displacement / Math.max(v.time, 0.01);
    const direction = Math.sign(displacement);

    line(ctx, 50, y + 35, w - 50, y + 35, "#64748b", 3);

    const range = Math.max(1, Math.abs(displacement));
    const travel = Math.min(180, range * 1.3);
    const offset = Math.sin(animationTime * 1.7) * travel;
    const x = center + offset * direction;

    drawBall(ctx, x, y, 25, "#0ea5e9");

    if (direction > 0) {
        arrow(ctx, x + 35, y, x + 120, y, "#4ade80", 4);
        text(ctx, "RIGHT →", x + 45, y - 35, "#4ade80", 17);
    } else if (direction < 0) {
        arrow(ctx, x - 35, y, x - 120, y, "#fb7185", 4);
        text(ctx, "← LEFT", x - 125, y - 35, "#fb7185", 17);
    } else {
        text(ctx, "NO DISPLACEMENT", center, y - 45, "#facc15", 16, "center");
    }

    text(ctx, `Displacement: ${displacement} m`, 40, 90);
    text(ctx, `Time: ${v.time} s`, 40, 120);
    text(ctx, `Velocity: ${velocity.toFixed(2)} m/s`, 40, 155, "#4ade80", 19);

    text(
        ctx,
        direction > 0 ? "Direction: Right" :
        direction < 0 ? "Direction: Left" :
        "Direction: No displacement",
        w - 40,
        90,
        "#facc15",
        16,
        "right"
    );

    text(
        ctx,
        "Velocity includes both magnitude and direction.",
        w / 2,
        350,
        "#cbd5e1",
        14,
        "center"
    );
}


/* =====================================================
   3. ACCELERATION - CHANGING VELOCITY
   ===================================================== */

function drawAcceleration(ctx, w, h, v) {
    text(ctx, "ACCELERATION - CHANGE IN VELOCITY", 35, 42, "#00e5ff", 20);

    const u = v.initial;
    const finalV = v.final;
    const t = Math.max(v.time, 0.01);
    const acceleration = (finalV - u) / t;

    const progress = (Math.sin(animationTime * 1.5) + 1) / 2;
    const currentVelocity = u + (finalV - u) * progress;
    const x = 80 + progress * (w - 230);

    drawGround(ctx, 290, w);
    drawBlock(ctx, x, 250, 55, "#0ea5e9");

    arrow(
        ctx,
        x + 40,
        250,
        x + 100 + Math.abs(acceleration) * 2,
        250,
        acceleration >= 0 ? "#4ade80" : "#fb7185",
        4
    );

    text(ctx, `Initial velocity: ${u} m/s`, 40, 90);
    text(ctx, `Final velocity: ${finalV} m/s`, 40, 120);
    text(ctx, `Time: ${t} s`, 40, 150);

    text(
        ctx,
        `Acceleration: ${acceleration.toFixed(2)} m/s²`,
        40,
        185,
        "#4ade80",
        19
    );

    text(
        ctx,
        `Current velocity: ${currentVelocity.toFixed(1)} m/s`,
        w - 35,
        90,
        "#facc15",
        16,
        "right"
    );

    text(
        acceleration >= 0 ? "ACCELERATION" : "RETARDATION",
        w / 2,
        355,
        "#cbd5e1",
        16,
        "center"
    );
}


/* =====================================================
   4. FREE FALL - FALLING BALL
   ===================================================== */

function drawFreeFall(ctx, w, h, v) {
    text(ctx, "FREE FALL - GRAVITY", 35, 42, "#00e5ff", 22);

    const g = v.gravity;
    const t = Math.max(v.time, 0.01);

    const maxY = 230;
    const phase = (animationTime * 0.7) % 2;
    const progress = phase / 2;
    const y = 85 + progress * maxY;

    drawGround(ctx, 345, w);

    line(ctx, 150, 80, 150, 345, "#64748b", 1);

    for (let yy = 90; yy < 340; yy += 25) {
        line(ctx, 143, yy, 157, yy, "#64748b", 1);
    }

    drawBall(ctx, w / 2, y, 22, "#f97316");

    arrow(
        ctx,
        w / 2 + 55,
        y + 5,
        w / 2 + 55,
        y + 75,
        "#fb7185",
        4
    );

    const finalVelocity = g * t;
    const distance = 0.5 * g * t * t;

    text(ctx, `Gravity: ${g} m/s²`, 35, 90);
    text(ctx, `Time entered: ${t} s`, 35, 120);

    text(
        ctx,
        `Final velocity: ${finalVelocity.toFixed(2)} m/s`,
        35,
        155,
        "#4ade80",
        17
    );

    text(
        ctx,
        `Distance fallen: ${distance.toFixed(2)} m`,
        35,
        185,
        "#facc15",
        17
    );

    text(
        ctx,
        "BALL FALLING UNDER GRAVITY",
        w / 2,
        385,
        "#cbd5e1",
        15,
        "center"
    );
}


/* =====================================================
   5. NEWTON'S FIRST LAW - INERTIA
   ===================================================== */

function drawNewton1(ctx, w, h, v) {
    text(ctx, "NEWTON'S FIRST LAW - INERTIA", 35, 42, "#00e5ff", 21);

    const net = v.force - v.friction;
    const balanced = Math.abs(net) < 0.001;

    drawGround(ctx, 300, w);

    const movement = balanced
        ? 0
        : Math.sin(animationTime * 1.4) * 100;

    const x = w / 2 + movement;

    drawBlock(ctx, x, 260, 65, "#0ea5e9");

    if (v.force > 0) {
        arrow(
            ctx,
            x + 40,
            245,
            x + 40 + v.force * 0.8,
            245,
            "#4ade80",
            4
        );
    }

    if (v.friction > 0) {
        arrow(
            ctx,
            x - 40,
            275,
            x - 40 - v.friction * 0.8,
            275,
            "#fb7185",
            4
        );
    }

    text(ctx, `Applied force: ${v.force} N`, 35, 100, "#4ade80", 16);
    text(ctx, `Opposing force: ${v.friction} N`, 35, 130, "#fb7185", 16);
    text(ctx, `Net force: ${net.toFixed(2)} N`, 35, 170, "#facc15", 18);

    text(
        ctx,
        balanced ? "BALANCED FORCES" : "UNBALANCED FORCES",
        w / 2,
        365,
        balanced ? "#4ade80" : "#fb7185",
        18,
        "center"
    );
}


/* =====================================================
   6. NEWTON'S SECOND LAW - F = MA
   ===================================================== */

function drawNewton2(ctx, w, h, v) {
    text(ctx, "NEWTON'S SECOND LAW", 35, 42, "#00e5ff", 22);

    const mass = Math.max(v.mass, 0.01);
    const force = v.force;
    const acceleration = force / mass;

    drawGround(ctx, 300, w);

    const distance = Math.min(220, acceleration * 12);
    const x = 90 + (
        (animationTime * (25 + distance)) % (w - 210)
    );

    drawBlock(ctx, x, 260, 65, "#0ea5e9");

    arrow(
        ctx,
        x + 40,
        250,
        x + 120 + distance * 0.2,
        250,
        "#4ade80",
        5
    );

    text(ctx, `Mass: ${mass} kg`, 35, 90);
    text(ctx, `Force: ${force} N`, 35, 120);

    text(
        ctx,
        `Acceleration: ${acceleration.toFixed(2)} m/s²`,
        35,
        155,
        "#4ade80",
        19
    );

    text(ctx, "F = m × a", w - 40, 100, "#facc15", 22, "right");

    text(
        ctx,
        "Greater force produces greater acceleration for the same mass.",
        w / 2,
        365,
        "#cbd5e1",
        14,
        "center"
    );
}


/* =====================================================
   7. NEWTON'S THIRD LAW - ACTION AND REACTION
   ===================================================== */

function drawNewton3(ctx, w, h, v) {
    text(ctx, "NEWTON'S THIRD LAW", 35, 42, "#00e5ff", 22);

    const force = v.force;
    const shift = Math.sin(animationTime * 1.7) *
        Math.min(75, force * 0.35);

    const leftX = w / 2 - 110 - shift;
    const rightX = w / 2 + 110 + shift;

    drawGround(ctx, 300, w);

    drawBlock(ctx, leftX, 250, 65, "#0ea5e9");
    drawBlock(ctx, rightX, 250, 65, "#f97316");

    arrow(ctx, leftX + 40, 210, leftX + 115, 210, "#4ade80", 4);
    arrow(ctx, rightX - 40, 275, rightX - 115, 275, "#fb7185", 4);

    text(ctx, "OBJECT A", leftX, 315, "#7dd3fc", 14, "center");
    text(ctx, "OBJECT B", rightX, 315, "#fdba74", 14, "center");

    text(ctx, `Action: ${force} N`, 35, 95, "#4ade80", 17);
    text(ctx, `Reaction: ${force} N`, 35, 125, "#fb7185", 17);

    text(
        ctx,
        "Equal magnitude, opposite directions",
        w / 2,
        370,
        "#facc15",
        16,
        "center"
    );
}/* =====================================================
   8. WORK DONE - MOVING OBJECT
   ===================================================== */

function drawWork(ctx, w, h, v) {
    text(ctx, "WORK DONE - FORCE × DISPLACEMENT", 35, 42, "#00e5ff", 20);

    const force = v.force;
    const distance = v.distance;
    const work = force * distance;

    drawGround(ctx, 300, w);

    const travel = Math.min(300, distance * 3);
    const x = 80 + (
        (animationTime * (25 + force * 0.12)) % Math.max(150, travel + 100)
    );

    drawBlock(ctx, x, 255, 65, "#0ea5e9");

    arrow(
        ctx, x + 40, 245,
        x + 115 + Math.min(force, 100),
        245, "#4ade80", 5
    );

    text(ctx, `Force: ${force} N`, 35, 95);
    text(ctx, `Displacement: ${distance} m`, 35, 125);
    text(ctx, `Work done: ${work.toFixed(2)} J`, 35, 165, "#4ade80", 20);
    text(ctx, "W = F × s", w - 40, 100, "#facc15", 22, "right");

    text(
        ctx,
        "The applied force moves the object forward.",
        w / 2, 365, "#cbd5e1", 14, "center"
    );
}


/* =====================================================
   9. KINETIC ENERGY - MOVING BALL
   ===================================================== */

function drawKinetic(ctx, w, h, v) {
    text(ctx, "KINETIC ENERGY - ENERGY OF MOTION", 35, 42, "#00e5ff", 20);

    const mass = v.mass;
    const velocity = v.velocity;
    const ke = 0.5 * mass * velocity * velocity;

    drawGround(ctx, 300, w);

    const speed = Math.min(300, velocity * 5);
    const x = 45 + (
        (animationTime * (20 + speed)) % (w - 100)
    );

    drawBall(ctx, x, 255, 25, "#0ea5e9");

    arrow(
        ctx, x + 35, 255,
        x + 110 + speed * 0.25,
        255, "#4ade80", 4
    );

    text(ctx, `Mass: ${mass} kg`, 35, 95);
    text(ctx, `Velocity: ${velocity} m/s`, 35, 125);

    text(
        ctx,
        `Kinetic Energy: ${ke.toFixed(2)} J`,
        35, 165, "#4ade80", 19
    );

    text(ctx, "KE = ½mv²", w - 40, 100, "#facc15", 22, "right");

    text(
        ctx,
        "A moving object possesses kinetic energy.",
        w / 2, 365, "#cbd5e1", 14, "center"
    );
}


/* =====================================================
   10. POTENTIAL ENERGY - RISING AND FALLING BALL
   ===================================================== */

function drawPotential(ctx, w, h, v) {
    text(ctx, "POTENTIAL ENERGY - HEIGHT", 35, 42, "#00e5ff", 21);

    const mass = v.mass;
    const height = v.height;
    const gravity = v.gravity;
    const pe = mass * gravity * height;

    const maxHeight = Math.min(210, height * 2.5);
    const phase = (Math.sin(animationTime * 1.4) + 1) / 2;
    const y = 285 - phase * maxHeight;

    drawGround(ctx, 320, w);

    line(ctx, 150, 320 - maxHeight, 150, 320, "#facc15", 2);
    arrow(ctx, 165, 320, 165, 320 - maxHeight, "#facc15", 3);

    drawBall(ctx, w / 2, y, 23, "#f97316");

    text(ctx, `Mass: ${mass} kg`, 35, 90);
    text(ctx, `Height: ${height} m`, 35, 120);
    text(ctx, `Gravity: ${gravity} m/s²`, 35, 150);

    text(
        ctx,
        `Potential Energy: ${pe.toFixed(2)} J`,
        35, 185, "#4ade80", 19
    );

    text(ctx, "PE = mgh", w - 40, 100, "#facc15", 22, "right");

    text(
        ctx,
        "Greater height means greater gravitational potential energy.",
        w / 2, 365, "#cbd5e1", 14, "center"
    );
}


/* =====================================================
   11. REFLECTION OF LIGHT - SPHERICAL MIRRORS
   CORRECTED RAY DIAGRAM ENGINE
   ===================================================== */

function drawMirror(ctx, w, h, values) {
    const isConcave = currentTopic.id === "concave";

    const objectDistance = Math.max(5, values.object);
    const focalLength = Math.max(5, values.focal);

    // Cartesian sign convention
    const u = -objectDistance;
    const f = isConcave ? -focalLength : focalLength;

    // Mirror formula:
    // 1/f = 1/v + 1/u
    const denominator = (1 / f) - (1 / u);
    const imageDistance = 1 / denominator;

    const magnification = -imageDistance / u;

    const vertexX = w * 0.67;
    const axisY = 220;

    const scale = Math.min(
        4,
        (vertexX - 100) / Math.max(objectDistance, focalLength, 1)
    );

    const objectX = vertexX - objectDistance * scale;
    const focalX = vertexX - focalLength * scale;
    const centreX = vertexX - 2 * focalLength * scale;

    const imageX = vertexX + imageDistance * scale;

    const objectHeight = 65;
    const imageHeight = objectHeight * magnification;

    const imageY = axisY - imageHeight;

    text(
        ctx,
        isConcave ? "CONCAVE MIRROR" : "CONVEX MIRROR",
        35, 35, "#00e5ff", 22
    );

    // Principal axis
    line(ctx, 25, axisY, w - 25, axisY, "#94a3b8", 2);

    // Mirror surface
    ctx.save();
    ctx.beginPath();

    if (isConcave) {
        ctx.moveTo(vertexX + 30, axisY - 115);
        ctx.quadraticCurveTo(
            vertexX - 35, axisY,
            vertexX + 30, axisY + 115
        );
    } else {
        ctx.moveTo(vertexX - 5, axisY - 115);
        ctx.quadraticCurveTo(
            vertexX + 55, axisY,
            vertexX - 5, axisY + 115
        );
    }

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();

    // Mirror label
    text(ctx, "P", vertexX, axisY + 22, "#ffffff", 15, "center");

    // Focal point and centre of curvature
    if (isConcave) {
        circle(ctx, focalX, axisY, 4, "#facc15");
        text(ctx, "F", focalX, axisY + 23, "#facc15", 16, "center");

        circle(ctx, centreX, axisY, 4, "#4ade80");
        text(ctx, "C", centreX, axisY + 23, "#4ade80", 16, "center");
    } else {
        circle(ctx, vertexX + focalLength * scale, axisY, 4, "#facc15");
        text(
            ctx,
            "F",
            vertexX + focalLength * scale,
            axisY + 23,
            "#facc15",
            16,
            "center"
        );

        circle(ctx, vertexX + 2 * focalLength * scale, axisY, 4, "#4ade80");
        text(
            ctx,
            "C",
            vertexX + 2 * focalLength * scale,
            axisY + 23,
            "#4ade80",
            16,
            "center"
        );
    }

    // Object
    arrow(
        ctx,
        objectX,
        axisY,
        objectX,
        axisY - objectHeight,
        "#4ade80",
        4
    );

    text(
        ctx,
        "OBJECT",
        objectX,
        axisY - objectHeight - 15,
        "#4ade80",
        13,
        "center"
    );

    // Image
    if (Number.isFinite(imageX) && Number.isFinite(imageY)) {
        const imageColor = imageDistance < 0 ? "#f472b6" : "#fb923c";

        if (Math.abs(imageHeight) < 300) {
            arrow(
                ctx,
                imageX,
                axisY,
                imageX,
                imageY,
                imageColor,
                4
            );

            text(
                ctx,
                imageDistance < 0 ? "VIRTUAL IMAGE" : "REAL IMAGE",
                imageX,
                imageY + (imageHeight > 0 ? -15 : 25),
                imageColor,
                12,
                "center"
            );
        }
    }

    // First ray: parallel to principal axis
    const rayStartX = objectX;
    const rayStartY = axisY - objectHeight;

    line(
        ctx,
        rayStartX,
        rayStartY,
        vertexX,
        rayStartY,
        "#facc15",
        2
    );

    if (isConcave) {
        // Reflected ray passes through F
        line(
            ctx,
            vertexX,
            rayStartY,
            imageX,
            imageY,
            "#38bdf8",
            2
        );
    } else {
        // Convex mirror: reflected ray diverges
        // Dashed extension passes through virtual F
        const reflectedEndX = w - 30;
        const reflectedEndY = rayStartY + 100;

        line(
            ctx,
            vertexX,
            rayStartY,
            reflectedEndX,
            reflectedEndY,
            "#38bdf8",
            2
        );

        line(
            ctx,
            vertexX,
            rayStartY,
            vertexX + focalLength * scale,
            axisY,
            "#f472b6",
            2,
            [7, 6]
        );
    }

    // Second ray: through centre of curvature (concave)
    // or directed towards centre of curvature (convex)
    if (isConcave) {
        line(
            ctx,
            objectX,
            rayStartY,
            centreX,
            axisY,
            "#a78bfa",
            2
        );

        line(
            ctx,
            centreX,
            axisY,
            objectX,
            rayStartY,
            "#a78bfa",
            2
        );
    } else {
        const virtualC = vertexX + 2 * focalLength * scale;

        line(
            ctx,
            objectX,
            rayStartY,
            vertexX,
            axisY,
            "#a78bfa",
            2
        );

        line(
            ctx,
            vertexX,
            axisY,
            objectX,
            rayStartY,
            "#a78bfa",
            2
        );

        line(
            ctx,
            vertexX,
            axisY,
            virtualC,
            axisY,
            "#a78bfa",
            1,
            [5, 5]
        );
    }

    // Numerical information
    text(
        ctx,
        `Object distance: ${objectDistance.toFixed(1)} cm`,
        35, 75, "#ffffff", 15
    );

    text(
        ctx,
        `Focal length: ${focalLength.toFixed(1)} cm`,
        35, 100, "#ffffff", 15
    );

    text(
        ctx,
        `Image distance: ${Math.abs(imageDistance).toFixed(2)} cm`,
        35, 130, "#38bdf8", 16
    );

    text(
        ctx,
        `Magnification: ${magnification.toFixed(2)}`,
        35, 160, "#4ade80", 16
    );

    text(
        ctx,
        imageDistance < 0 ? "Image: Real" : "Image: Virtual",
        35, 190, "#facc15", 15
    );

    text(
        ctx,
        magnification > 0 ? "Orientation: Erect" : "Orientation: Inverted",
        35, 215, "#facc15", 15
    );

    text(
        ctx,
        isConcave
            ? "Concave mirror: image depends on object position."
            : "Convex mirror: virtual, erect and diminished image.",
        w / 2,
        385,
        "#cbd5e1",
        13,
        "center"
    );
}/* ==========================================
   PHYSIX 3D - PART 4/4
   SOUND, RESULTS, RESET & INITIALIZATION
   ========================================== */

// 1. SOUND AND ECHO SIMULATION

function drawEcho(ctx, w, h, v) {
    const distance = Math.max(1, Number(v.distance) || 100);
    const speed = 340;
    const time = (2 * distance) / speed;

    text(ctx, "SOUND AND ECHO", 25, 35, 20, "#38bdf8");

    const wallX = w - 90;
    const sourceX = 100;
    const centerY = h / 2;

    drawBall(ctx, sourceX, centerY, 16, "#38bdf8");
    line(ctx, sourceX, centerY, wallX, centerY, "#facc15", 3);
    line(ctx, wallX, centerY - 100, wallX, centerY + 100, "#94a3b8", 7);

    text(ctx, "Sound source", sourceX - 35, centerY + 45, 13);
    text(ctx, "Reflecting wall", wallX - 65, centerY + 125, 13);

    const movingX = sourceX + ((animationTime * 100) % Math.max(100, wallX - sourceX));
    circle(ctx, movingX, centerY, 7, "#facc15");

    text(ctx, "Sound travels to the wall and returns", 25, 85, 15);
    text(ctx, "Distance to wall: " + distance + " m", 25, h - 65, 15);
    text(ctx, "Echo time: " + time.toFixed(3) + " s", 25, h - 35, 15);
}


// 2. CALCULATE RESULTS

function runSimulation() {
    if (!currentTopic) return;

    const v = getControls();
    let result = "";

    switch (currentTopic.id) {

        case "speed": {
            const distance = Number(v.distance) || 0;
            const time = Number(v.time) || 0;
            const speed = time > 0 ? distance / time : 0;

            result = `
                <h3>Calculation Result</h3>
                <p>Distance = ${distance} m</p>
                <p>Time = ${time} s</p>
                <h2>Speed = ${speed.toFixed(2)} m/s</h2>
                <p>Formula: Speed = Distance ÷ Time</p>
            `;
            break;
        }

        case "velocity": {
            const displacement = Number(v.displacement) || 0;
            const time = Number(v.time) || 0;
            const velocity = time > 0 ? displacement / time : 0;

            result = `
                <h3>Calculation Result</h3>
                <p>Displacement = ${displacement} m</p>
                <p>Time = ${time} s</p>
                <h2>Velocity = ${velocity.toFixed(2)} m/s</h2>
                <p>Formula: Velocity = Displacement ÷ Time</p>
            `;
            break;
        }

        case "acceleration": {
            const initial = Number(v.initial) || 0;
            const final = Number(v.final) || 0;
            const time = Number(v.time) || 0;
            const acceleration = time > 0 ? (final - initial) / time : 0;

            result = `
                <h3>Calculation Result</h3>
                <p>Initial velocity = ${initial} m/s</p>
                <p>Final velocity = ${final} m/s</p>
                <p>Time = ${time} s</p>
                <h2>Acceleration = ${acceleration.toFixed(2)} m/s²</h2>
                <p>Formula: a = (v - u) ÷ t</p>
            `;
            break;
        }

        case "freefall": {
            const time = Number(v.time) || 0;
            const g = 9.8;
            const distance = 0.5 * g * time * time;
            const velocity = g * time;

            result = `
                <h3>Free Fall Result</h3>
                <p>Time = ${time} s</p>
                <h2>Distance fallen = ${distance.toFixed(2)} m</h2>
                <p>Final velocity = ${velocity.toFixed(2)} m/s</p>
                <p>Using g = 9.8 m/s²</p>
            `;
            break;
        }

        case "newton1": {
            result = `
                <h3>Newton's First Law</h3>
                <h2>Law of Inertia</h2>
                <p>An object remains at rest or in uniform motion unless acted upon by an external unbalanced force.</p>
            `;
            break;
        }

        case "newton2": {
            const mass = Number(v.mass) || 0;
            const acceleration = Number(v.acceleration) || 0;
            const force = mass * acceleration;

            result = `
                <h3>Calculation Result</h3>
                <p>Mass = ${mass} kg</p>
                <p>Acceleration = ${acceleration} m/s²</p>
                <h2>Force = ${force.toFixed(2)} N</h2>
                <p>Formula: F = m × a</p>
            `;
            break;
        }

        case "newton3": {
            const force = Number(v.force) || 0;

            result = `
                <h3>Newton's Third Law</h3>
                <h2>Action = Reaction</h2>
                <p>Action force = ${force} N</p>
                <p>Reaction force = ${force} N in the opposite direction.</p>
            `;
            break;
        }

        case "work": {
            const force = Number(v.force) || 0;
            const distance = Number(v.distance) || 0;
            const work = force * distance;

            result = `
                <h3>Calculation Result</h3>
                <p>Force = ${force} N</p>
                <p>Displacement = ${distance} m</p>
                <h2>Work Done = ${work.toFixed(2)} J</h2>
                <p>Formula: W = F × s</p>
            `;
            break;
        }

        case "energy": {
            const mass = Number(v.mass) || 0;
            const velocity = Number(v.velocity) || 0;
            const energy = 0.5 * mass * velocity * velocity;

            result = `
                <h3>Kinetic Energy Result</h3>
                <p>Mass = ${mass} kg</p>
                <p>Velocity = ${velocity} m/s</p>
                <h2>Kinetic Energy = ${energy.toFixed(2)} J</h2>
                <p>Formula: KE = ½mv²</p>
            `;
            break;
        }

        case "potential": {
            const mass = Number(v.mass) || 0;
            const height = Number(v.height) || 0;
            const energy = mass * 9.8 * height;

            result = `
                <h3>Potential Energy Result</h3>
                <p>Mass = ${mass} kg</p>
                <p>Height = ${height} m</p>
                <h2>Potential Energy = ${energy.toFixed(2)} J</h2>
                <p>Formula: PE = mgh</p>
            `;
            break;
        }

        case "concave":
        case "convex": {
            const u = -(Number(v.object) || 20);
            const focal = Number(v.focal) || 10;
            const f = currentTopic.id === "concave" ? -focal : focal;

            const denominator = (1 / f) - (1 / u);
            const imageDistance = denominator !== 0 ? 1 / denominator : Infinity;
            const magnification = -imageDistance / u;

            result = `
                <h3>Mirror Calculation</h3>
                <p>Object distance (u) = ${u} cm</p>
                <p>Focal length (f) = ${f} cm</p>
                <h2>Image distance (v) = ${
                    Number.isFinite(imageDistance)
                    ? imageDistance.toFixed(2) + " cm"
                    : "Infinity"
                }</h2>
                <p>Magnification = ${
                    Number.isFinite(magnification)
                    ? magnification.toFixed(2)
                    : "Infinity"
                }</p>
                <p>Mirror formula: 1/f = 1/v + 1/u</p>
            `;
            break;
        }

        case "echo": {
            const distance = Number(v.distance) || 0;
            const time = (2 * distance) / 340;

            result = `
                <h3>Echo Calculation</h3>
                <p>Distance from wall = ${distance} m</p>
                <p>Speed of sound = 340 m/s</p>
                <h2>Time = ${time.toFixed(3)} seconds</h2>
                <p>Formula: Time = 2 × Distance ÷ Speed</p>
            `;
            break;
        }

        default:
            result = "<p>Result is not available for this topic.</p>";
    }

    const resultArea = document.getElementById("resultArea");

    if (resultArea) {
        resultArea.innerHTML = result;
    }

    drawSimulation();
}


// 3. RESET SIMULATION

function resetSimulation() {
    if (!currentTopic) return;

    createControls();

    const resultArea = document.getElementById("resultArea");

    if (resultArea) {
        resultArea.innerHTML = "";
    }

    animationTime = 0;
    drawSimulation();
}


// 4. UPDATE CONTROL AND REFRESH SIMULATION

function refreshSimulation() {
    drawSimulation();
}


// 5. INITIALIZE PHYSIX

function initPHYSIX() {
    renderChapters();

    window.addEventListener("resize", function () {
        resizeCanvas();
        drawSimulation();
    });

    const exploreButton = document.getElementById("exploreButton");

    if (exploreButton) {
        exploreButton.onclick = showChapters;
    }

    showScreen("homeScreen");
}


// 6. MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS

window.showHome = showHome;
window.showChapters = showChapters;
window.openChapter = openChapter;
window.backToTopics = backToTopics;
window.openSimulation = openSimulation;
window.runSimulation = runSimulation;
window.resetSimulation = resetSimulation;
window.updateControl = updateControl;


// 7. START WHEN PAGE LOADS

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPHYSIX);
} else {
    initPHYSIX();
}