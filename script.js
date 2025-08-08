const minRange = document.getElementById("min-range");
const maxRange = document.getElementById("max-range");
const minPrice = document.getElementById("min-price");
const maxPrice = document.getElementById("max-price");
const priceGap = 50;

function updatePrices() {
    let minVal = parseInt(minRange.value);
    let maxVal = parseInt(maxRange.value);
     
    // Prevent Crossing Over
    if (maxVal - minVal < priceGap) {
        if(maxRange.value == maxVal) {
            minRange.value = maxVal - priceGap;
        }else {
            maxRange.value = minVal + priceGap;
        }
    }

    minPrice.textContent = `$${minVal}`;
    maxPrice.textContent = `$${maxVal}`;

    const fill = document.querySelector(".range-fill");

    const rangeMin = parseInt(minRange.value);
    const rangeMax = parseInt(maxRange.value);

    const minPercent = ((minVal - rangeMin) / (rangeMax - rangeMin));
    const maxPercent = ((maxVal - rangeMin) / (rangeMax - rangeMin));

    fill.style.left = minPercent + "%";
    fill.style.width = (maxPercent - minPercent) + '%';
}

minRange.addEventListener('input', updatePrices);
maxRange.addEventListener('input', updatePrices);