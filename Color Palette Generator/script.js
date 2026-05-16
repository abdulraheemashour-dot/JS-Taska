let palet = document.getElementById("palette");
let btn = document.getElementById("generateBtn");

function getRandomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

function generateBox() {
    let x = document.createElement("div");
    x.className = "color-box";
    let randomColor = getRandomColor();
    x.style.backgroundColor = randomColor;
    x.innerText = randomColor;
    x.onclick = function() {
        alert("Color Code: " + randomColor);
    };
    return x;
}

function generatepalette() {
    palet.innerHTML = "";
    for (let i = 0; i < 5; i++) {
        palet.appendChild(generateBox());
    }
}

btn.onclick = generatepalette;

generatepalette();