const grid = document.querySelector(".grid");

let b = true;

let gridSize = 0;

while(b) {
    const gridSizeCk = prompt("grid size(max 240):");
    if(gridSizeCk <= 240) {
        b = false;
        gridSize = gridSizeCk;
    } else {
        alert("Grid size too big");
    }
}

const sqrPadding = 480 / (gridSize * 2);

document.documentElement.style.setProperty(
    "--sqr-padding",
    `${sqrPadding}px`
);

for (let i = 1; i <= gridSize; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    grid.appendChild(row);
    for (let j = 1; j <= gridSize; j++) {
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
});

const clear = document.querySelector(".btn-clear");

clear.addEventListener("click", () => {
    sqr.forEach((sqr) => {
        sqr.classList.remove("is-hovered");
    })
})