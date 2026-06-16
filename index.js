const container = document.querySelector(".container");
const btn = document.querySelector(".amountSelector");

btn.addEventListener("click", () => {
    const user = prompt("Cantidad para los lados?: ");
    render(user < 100 ? user : 100);
});

function randomColor (blackness) {
    const r = Math.floor(Math.random() * 256) - blackness * 10 * 256 / 100;
    const g = Math.floor(Math.random() * 256) - blackness * 10 * 256 / 100;
    const b = Math.floor(Math.random() * 256) - blackness * 10 * 256 / 100;
    return `rgb(${r}, ${g}, ${b})`;
}

function render(sideAmount) {
    container.innerHTML = "";
    for (let i = 0; i < sideAmount * sideAmount; i++) {
        const square = document.createElement("div");
        const sidespx = 600 / sideAmount;
        square.style.height = `${sidespx}px`;
        square.style.width = `${sidespx}px`;
        square.style.backgroundColor = "pink";
        let blackness = 0;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = randomColor(blackness);
            blackness++;
        });

        
        container.appendChild(square);
}
}

render(16);