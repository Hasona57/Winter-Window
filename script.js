document.addEventListener('DOMContentLoaded', () => {

    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    document.getElementById('date').textContent =
        `${day}/${month}/${year}`;

    const snowArea = document.getElementById('snow-area');
    const light = document.getElementById('window-light');
    let isNight = true;
    document.body.classList.add("night");
    light.addEventListener('click', () => {
        isNight = !isNight;

        document.body.className = isNight ? "night" : "day";
        light.style.background = isNight
            ? "rgba(255,255,200,0.15)"
            : "rgba(255,255,180,0.4)";
    });

    function createSnowflake() {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    snow.innerText = "❄";

    let x = Math.random() * snowArea.clientWidth;
    let y = -20;

    let vx = (Math.random() - 0.5) * 0.8;
    let vy = Math.random() * 0.6 + 0.6;
    let drift = (Math.random() - 0.5) * 0.02;
    let rotation = Math.random() * 360;
    let vr = (Math.random() - 0.5) * 1;

    snow.style.left = x + "px";
    snow.style.top = y + "px";

    snowArea.appendChild(snow);

    function animate() {
        x += vx + Math.sin(y * 0.05) * 0.5;
        y += vy;
        vx += drift;
        rotation += vr;

        snow.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;

        if (y < snowArea.clientHeight + 40) {
            requestAnimationFrame(animate);
        } else {
            snow.remove();
        }
    }

    animate();
    }



    if (month === 12) {
        setInterval(() => {
            if (snowArea.childElementCount < day) {
                createSnowflake();
            }
        }, 600);
    }
});
