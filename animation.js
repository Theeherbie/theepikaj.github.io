
(() => {
    const canvas = document.getElementById("vt-wave-background");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width, height, particles = [];
    let animationFrame;
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const colors = [
        "174, 0, 255",
        "211, 45, 255",
        "0, 220, 255"
    ];

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(
            100,
            Math.floor((width * height) / 13000)
        );

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            radius: Math.random() * 1.8 + 0.7,
            color: colors[Math.floor(Math.random() * colors.length)]
        }));

        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, i) => {
            if (!reducedMotion) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            }

            // Glowing network nodes
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, 0.9)`;
            ctx.shadowBlur = 12;
            ctx.shadowColor = `rgba(${p.color}, 0.8)`;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Connections between nearby nodes
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 145) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle =
                        `rgba(160, 65, 255, ${0.18 * (1 - distance / 145)})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        });

        if (!reducedMotion) {
            animationFrame = requestAnimationFrame(draw);
        }
    }

    window.addEventListener("resize", resize);
    resize();

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            cancelAnimationFrame(animationFrame);
        } else if (!reducedMotion) {
            draw();
        }
    });
})();
