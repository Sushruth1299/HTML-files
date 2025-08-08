const mathgrade = document.getElementById("math");
const elagrade = document.getElementById("english");
const scigrade = document.getElementById("science");
const ssgrade = document.getElementById("history");
const avg = document.getElementById("average");
const score = document.getElementById("score");
const grade_review = document.getElementById("grade-review");

grade_review.addEventListener('click', () => {
    if (mathgrade.value < 0 || mathgrade.value > 100) {
        avg.innerHTML = "Some grades are either below 0 or above 100";
        score.innerHTML = ""
    }
    else if (elagrade.value < 0 || elagrade.value > 100) {
        avg.innerHTML = "Some grades are either below 0 or above 100";
        score.innerHTML = ""
    }
    else if (scigrade.value < 0 || scigrade.value > 100) {
        avg.innerHTML = "Some grades are either below 0 or above 100";
        score.innerHTML = ""
    }
    else if (ssgrade.value < 0 || ssgrade.value > 100) {
        avg.innerHTML = "Some grades are either below 0 or above 100";
        score.innerHTML = ""
    }
    else {
        average = (parseFloat(mathgrade.value) + parseFloat(elagrade.value) + parseFloat(scigrade.value) + parseFloat(ssgrade.value)) / 4;
        avg.innerHTML = `Average grade: ${average}`
        if (isNaN(average)) {
            score.innerHTML = "Score cannot be found";
        }else if (average >= 90) {
            score.innerHTML = "Score: A, You Passed";
        }else if (average >= 80 && average < 90) {
            score.innerHTML = "Score: B, You are proficient";
        }else if (average >= 70 && average < 80) {
            score.innerHTML = "Score: C, You are on track";
        }else if (average >= 60 && average < 70) {
            score.innerHTML = "Score: D, You still aren't ready";
        }else {
            score.innerHTML = "Score: F, You Failed";
        }
    }
});