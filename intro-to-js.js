function onClick() {
    document.getElementById("content-holder").innerHTML = "Good Job";
    document.getElementById("content-holder").style.color = "#00FF00";
}

const dropdown = document.querySelector(".dropdown-button");
const dropdown_content = document.querySelector(".dropdown-content");

dropdown.addEventListener("click", () => {
    dropdown_content.classList.toggle("hide");
});

function option1() {
    document.getElementById("options").innerHTML = "Option 1";
    document.getElementById("options").style.color = "#00FF00";
}

function option2() {
    document.getElementById("options").innerHTML = "Option 2";
    document.getElementById("options").style.color = "#00FF00";
}

function option3() {
    document.getElementById("options").innerHTML = "Option 3";
    document.getElementById("options").style.color = "#00FF00";
}
