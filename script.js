
let forTable = document.getElementById('numberInput');
let to = document.getElementById('rangeInput');
let btn = document.getElementById('generateBtn');
let result = document.getElementById('result');
let outPutCont = document.getElementById('tableBody');


const showError = (msg) => {
    let error = document.createElement('p');
    error.textContent = msg;
    error.classList.add('error');
    document.querySelector('.errorContainer').appendChild(error);
    btn.disabled = true;

    setTimeout(() => {
        error.remove();
        btn.disabled = false;
    },3000);
}

btn.addEventListener('click', ()  => {
    let forValue = parseInt(forTable.value);
    let toValue = parseInt(to.value);

    if (isNaN(forValue) || isNaN(toValue)) {

       showError('Please enter valid numbers');
        return;
    } 

    outPutCont.innerHTML = '';

    
    for (let i = 1; i <= toValue; i++) {

        let row = document.createElement('tr');
        row.classList.add('resultRow');
        let expressionCell = document.createElement('td');
        let equalsCell = document.createElement('td');
        let resultCell = document.createElement('td');

        expressionCell.textContent = `${forValue} x ${i}`;
        equalsCell.textContent = '=';
        resultCell.textContent = forValue * i;

        row.appendChild(expressionCell);
        row.appendChild(equalsCell);
        row.appendChild(resultCell);

        outPutCont.appendChild(row);

    }
    
})