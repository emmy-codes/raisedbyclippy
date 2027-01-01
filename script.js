// 1. Live System Tray Clock
function updateClock() {
    const clockEl = document.getElementById("clock");
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hours}:${minutes}`;
}
updateClock();
setInterval(updateClock, 1000 * 30); // Update every 30 seconds

// 2. Track window layering (so whichever window you click jumps to the front)
let topZIndex = 20;

function bringToFront(win) {
    topZIndex += 1;
    win.style.zIndex = topZIndex;
}

// 3. Open / Close / Minimize Windows
document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-open");
        const targetWin = document.getElementById(targetId);
        if (targetWin) {
            targetWin.classList.remove("hidden");
            bringToFront(targetWin);
        }
        closeStartMenu();
    });
});

document.querySelectorAll("[data-close], [data-minimize]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId =
            btn.getAttribute("data-close") || btn.getAttribute("data-minimize");
        const targetWin = document.getElementById(targetId);
        if (targetWin) {
            targetWin.classList.add("hidden");
        }
    });
});

// 4. Start Menu Toggle
const startBtn = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");

function closeStartMenu() {
    startMenu.classList.add("hidden");
    startBtn.setAttribute("aria-expanded", "false");
}

startBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isHidden = startMenu.classList.toggle("hidden");
    startBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Close Start menu if you click anywhere else on the desktop
document.addEventListener("click", (event) => {
    if (!startMenu.contains(event.target) && event.target !== startBtn) {
        closeStartMenu();
    }
});

// 5. Easter Eggs (Recycle Bin & Shut Down)
document.getElementById("recycle-bin").addEventListener("click", () => {
    alert("Nothing to delete. We keep the physical media here.");
});

document.getElementById("shutdown-btn").addEventListener("click", () => {
    closeStartMenu();
    alert("It is now safe to turn off your computer.");
});

// 6. Draggable Windows
document.querySelectorAll("[data-drag-handle]").forEach((handle) => {
    const winId = handle.getAttribute("data-drag-handle");
    const win = document.getElementById(winId);
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    handle.addEventListener("mousedown", (event) => {
        if (event.target.tagName === "BUTTON") return; // Ignore clicks on _, □, X
        isDragging = true;
        bringToFront(win);

        // Convert centered CSS transform into exact pixel coordinates
        const rect = win.getBoundingClientRect();
        win.style.transform = "none";
        win.style.left = `${rect.left}px`;
        win.style.top = `${rect.top}px`;

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
    });

    document.addEventListener("mousemove", (event) => {
        if (!isDragging) return;
        win.style.left = `${event.clientX - offsetX}px`;
        win.style.top = `${event.clientY - offsetY}px`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
});