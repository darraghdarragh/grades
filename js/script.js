function askMarks() {
    let count = document.getElementById("count").value;

    let container = document.getElementById("marksInput");
    container.innerHTML = "";

    for (let i = 1; i <= count; i++) {
        container.innerHTML += `
            <label>Enter mark for subject ${i}:</label>
            <input type="number" id="sub${i}" min="0" max="100"><br>
        `;
    }

    container.innerHTML += `<br><button onclick="computeResults(${count})">Calculate</button><br><br>`;
}

function computeResults(count) {
    let total = 0;
    let output = "<h2>Your Results:</h2>";

    for (let i = 1; i <= count; i++) {
        let mark = Number(document.getElementById(`sub${i}`).value);
        total += mark;
        output += `Subject ${i}: ${mark}<br>`;
    }

    let avg = total / count;

    let grade = "";
    if (avg >= 90) grade = "A";
    else if (avg >= 80) grade = "B";
    else if (avg >= 70) grade = "C";
    else if (avg >= 60) grade = "D";
    else if (avg >= 50) grade = "E";
    else grade = "F";

    output += `<br><strong>Average:</strong> ${avg.toFixed(2)}<br>`;
    output += `<strong>Grade:</strong> ${grade}`;

    document.getElementById("results").innerHTML = output;
}
