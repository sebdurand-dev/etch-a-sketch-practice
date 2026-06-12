const container = document.querySelector("#container");

// Draw initial squares
redrawSquares(4); 

// Adds an event listener that assigns random rgb color for a square when triggered
function colorSquares() {
    const currentItems = document.querySelectorAll(".griditem");
    currentItems.forEach(element => { 
        element.addEventListener('mouseenter', () => { 
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            const rgbColor = `rgb(${r}, ${g}, ${b})`;
            element.style.backgroundColor = rgbColor;
        }); 
    });
}

// Removes all current squares and draws new ones based on user input
function redrawSquares(numSquares) {
    const currentItems = document.querySelectorAll(".griditem");
    currentItems.forEach(element => {
        element.remove();
    });

    const squarestotal = numSquares * numSquares;
    const size = 960 / numSquares;

    for (let i = 0; i < squarestotal; i++) {
        const grid = document.createElement("div");
        grid.className = "griditem";
        grid.style.width = `${size}px`;
        grid.style.height = `${size}px`;

        container.appendChild(grid);
    }
    // Add event listeners to new squares
    colorSquares();
}

const btn = document.getElementById("changesquares");

btn.addEventListener('click', () => {
    let userInput = prompt("How many squares per side you like to draw with?: ");
    let numSquares = parseInt(userInput, 10);

   
    // Ensures non-numeric and invalid values cannot be used, caps to 100 squares for performance
    if (!isNaN(numSquares) && numSquares > 0 && numSquares <= 100) {
        redrawSquares(numSquares);
    } else if (numSquares > 100) {
        alert("Please enter a number 100 or less to protect performance.");
    }
});
