const buttons = document.querySelectorAll(".color-btn");
const body = document.body;
const colorCode = document.getElementById("colorcode");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const color = button.dataset.color;
        body.style.backgroundColor = color;
        colorCode.textContent = color;
    });
});

document.getElementById("random").addEventListener("click", () => {

    const randomColor =
        "#" + Math.floor(Math.random() * 16777215).toString(16);

    body.style.backgroundColor = randomColor;
    colorCode.textContent = randomColor;
});