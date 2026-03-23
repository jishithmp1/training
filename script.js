const boxes = document.querySelectorAll(".box");
const container = document.querySelector(".container");

    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
    
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        container.style.background = `radial-gradient(
        circle 70px at ${x}px ${y}px,  rgba(244, 167, 244, 0.8) 30%,
            rgba(214, 134, 214, 0.4) 30%,
            rgb(255, 252, 255) 60%,
            transparent 100%
        )`;
    })