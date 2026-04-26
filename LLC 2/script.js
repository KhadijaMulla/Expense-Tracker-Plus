let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = localStorage.getItem("budget") || 0;
let chart;

function setBudget() {
    budget = document.getElementById("budgetInput").value;
    localStorage.setItem("budget", budget);
    document.getElementById("budgetText").innerText = "Budget: ₹" + budget;
}

function addExpense() {
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (!amount || category === "") {
        alert("Enter valid data");
        return;
    }

    expenses.push({ amount, category, date });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";

    updateUI();
}

function updateUI() {
    let total = 0;
    let map = {};

    expenses.forEach(e => {
        total += e.amount;
        map[e.category] = (map[e.category] || 0) + e.amount;
    });

    document.getElementById("total").innerText = "₹" + total;

    let summary = document.getElementById("summary");
    summary.innerHTML = "";

    for (let key in map) {
        let li = document.createElement("li");
        li.innerText = key + ": ₹" + map[key];
        summary.appendChild(li);
    }

    drawChart(map);
}

function drawChart(data) {
    let ctx = document.getElementById("myChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data)
            }]
        }
    });
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

window.onload = function () {
    document.getElementById("budgetText").innerText = "Budget: ₹" + budget;
    updateUI();
};