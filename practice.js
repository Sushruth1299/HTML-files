let count = 0;
const division = document.querySelector('div');
const output = document.getElementById('out');

division.addEventListener('click', () => {
    count++;
    output.innerHTML = `div element clicked ${count} times`;
});