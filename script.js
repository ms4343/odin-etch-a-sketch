const grid = document.querySelector(".grid");

for (let i = 1; i <= 40; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    grid.appendChild(row);
    for (let j = 1; j <= 40; j++) {
        const sqr = document.createElement("div");
        sqr.classList.add("sqr");
        row.appendChild(sqr);
    }
}

const sqr = document.querySelectorAll("div.sqr");

sqr.forEach((sqr) => {
    sqr.addEventListener("mouseenter", () => {
        sqr.classList.add("is-hovered");
    })
    //sqr.addEventListener("mouseleave", () => {
    //    sqr.classList.remove("is-hovered");
    //})
});