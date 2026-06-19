const form = document.getElementById("expenseForm");
const table = document.getElementById("expenseTable");
const search = document.getElementById("search");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const expense = {
        amount: Number(document.getElementById("amount").value),
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        date: document.getElementById("date").value
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    form.reset();
});

function displayExpenses(){

    table.innerHTML = "";

    expenses.forEach((expense,index)=>{

        table.innerHTML += `
        <tr>
            <td>${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.description}</td>
            <td>${expense.date}</td>
            <td>
                <button class="delete-btn" onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    updateStats();
}

function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
}

search.addEventListener("keyup", ()=>{

    const value = search.value.toLowerCase();

    const rows = document.querySelectorAll("#expenseTable tr");

    rows.forEach(row=>{

        row.style.display =
        row.innerText.toLowerCase().includes(value)
        ? ""
        : "none";
    });
});

function updateStats(){

    const total = expenses.reduce(
        (sum,item)=>sum + item.amount,
        0
    );

    const highest =
    expenses.length > 0
    ? Math.max(...expenses.map(e=>e.amount))
    : 0;

    document.getElementById(
        "totalExpense"
    ).innerText = total;

    document.getElementById(
        "totalEntries"
    ).innerText = expenses.length;

    document.getElementById(
        "highestExpense"
    ).innerText = highest;
}

