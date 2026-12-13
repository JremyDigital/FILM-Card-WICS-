const yearDisplay = document.getElementById("year");
const year = new Date().getFullYear();
yearDisplay.textContent = year;

const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
});

tl.from("#film-card", {
    opacity: 0,
    scale: 0.95,
    y: 30,
    duration: 1.5,
})
    .from(
        "#title",
        {
            y: 40,
            opacity: 0,
            duration: 1.2,
        },
        "-=0.8",
    )
    .from(
        "#director",
        {
            y: 20,
            opacity: 0,
            duration: 0.8,
        },
        "-=0.6",
    )
    .from(
        "#summary",
        {
            y: 20,
            opacity: 0,
            duration: 1,
        },
        "-=0.4",
    )
    .from(
        "footer",
        {
            opacity: 0,
            duration: 1,
        },
        "-=0.3",
    );
