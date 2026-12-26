const grid = document.querySelector(".grid");

for (let i = 1; i <= 4; i++) {
    const row = document.createElement("div");
    row.classList.add("row-" + i);
    grid.appendChild(row);
    for (let j = 1; j <= 4; j++) {
        const sqr = document.createElement("div");
        sqr.classList.add("sqr-" + i + j);
        row.appendChild(sqr);
    }
}