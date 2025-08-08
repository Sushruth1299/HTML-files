const inc = document.getElementById("increase");
const dec = document.getElementById("decrease");

const counter = document.getElementById("counter");
const dec_out = document.getElementById("decreased");
const inc_out = document.getElementById("increased");

let int = 0;
let increased = 0;
let decreased = 0;

counter.innerHTML = int;

inc.addEventListener('click', () => {
    int++;
    increased++;
    counter.innerHTML = int;
    inc_out.innerHTML = `User increased ${increased} times`;
});

dec.addEventListener('click', () => {
    int--;
    decreased++;
    counter.innerHTML = int;
    dec_out.innerHTML = `User decreased ${decreased} times`;
});