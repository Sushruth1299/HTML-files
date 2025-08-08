// DOM Elements
const input = document.getElementById("input1");
const button = document.getElementById("review");
const res = document.getElementById("out");

button.addEventListener('click', () => {
    // Is number positive?
    let n = input.value;
    let color = "white";
    if (isNaN(n) || n <= 1) {
        res.innerHTML = "Please enter a number greater than 1";
        color = "red";
    }
    let is_prime = true;
    for(let i = 2; i <= Math.sqrt(n); i++) {
        if ((n % i) === 0) {
            is_prime = false;
            break;
        }
    }
    
    if (is_prime) {
        res.innerHTML = `${n} is prime`;
        color = 'lime';
    }else {
        res.innerHTML = `${n} is not prime`;
        color = 'red';
    }

    res.style.color = color;
});