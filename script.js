const button = document.getElementById("colorBtn");
let isActive = true;

button.addEventListener("click", function () {
    if (isActive) {
        document.body.style.backgroundColor = "#ffa5ffff";
        isActive = false;
    } else {
        document.body.style.backgroundColor = "#f2f6fc";
        isActive = true;
    }
});
