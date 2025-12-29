const categoriesId = [2, 3, 4, 6, 8, 9];
const scoreDisplay = document.getElementById('score display');
const table = document.querySelector('table');
const tbody = table.querySelector('tbody');
const thead = table.querySelector('thead');
const playButton = document.getElementById('play');
const apiCategoryUrl = 'https://rithm-jeopardy.herokuapp.com/api/categories?count=6';

//Populate the table headers
async function populateTableHeaders() {
    const res = await fetch(apiCategoryUrl);
    const data = await res.json();
    const titles = data.map(cat => cat.title);
    thead.innerHTML = '<tr></tr>';
    for (const title of titles) {
        const th = document.createElement('th');
        th.textContent = title;
        thead.querySelector('tr').appendChild(th);
    }
}
populateTableHeaders();

//Populate the table body
async function populateTableBody() {
    tbody.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const row = document.createElement('tr');
        for (const catId of categoriesId) {
            const res = await fetch(`https://rithm-jeopardy.herokuapp.com/api/category?id=${catId}`);
            const data = await res.json();
            const clue = data.clues[i];
            const td = document.createElement('td');
            td.textContent = clue.value || 500;
            row.appendChild(td);
        } 
        tbody.appendChild(row);
    }
}
populateTableBody();

//Initialize scoreDisplay
let score = 0;
scoreDisplay.textContent = score;
//Update scoreDisplay
function updateScore(points) {
    score += points;
    scoreDisplay.textContent = score;
}
//Event listener for play button
playButton.addEventListener('click', () => {
    score = 0;
    scoreDisplay.textContent = score;
    populateTableHeaders();
    populateTableBody();
});

// Click event for table cells
tbody.addEventListener('click', async function(event) {
    const cell = event.target;
    if (cell.tagName !== 'TD' || cell.classList.contains('used')) return;

    const cellIndex = cell.cellIndex;
    const rowIndex = cell.parentElement.rowIndex - 1;
    const catId = categoriesId[cellIndex];

    const res = await fetch(`https://rithm-jeopardy.herokuapp.com/api/category?id=${catId}`);
    const data = await res.json();
    const clue = data.clues[rowIndex];
    const userAnswer = prompt(clue.question);

    if (userAnswer && userAnswer.toLowerCase() === clue.answer.toLowerCase()) {
        alert('Correct!');
        updateScore(clue.value || 500);
    } else {
        alert(`Incorrect! The correct answer was: ${clue.answer}`);
        updateScore(-(clue.value || 500));
    }
    cell.classList.add('used');
    cell.textContent = '';
});

