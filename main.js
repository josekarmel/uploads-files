const expenses = [];

const addExpense = (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  const newExpense = {
    id: Date.now(),
    title,
    amount,
    category,
    date,
  };

  expenses.push(newExpense);
  renderExpenses();

  // Clear form
  document.querySelector("form").reset();
};

const renderExpenses = () => {
  const expenseList = document.getElementById("expenseTableBody");
  expenseList.innerHTML = "";

  expenses.forEach((item) => {
    const row = `
      <tr>
        <td>${item.title}</td>
        <td>${item.amount}</td>
        <td>${item.category}</td>
        <td>${item.date}</td>
        <td>
          <button onclick="editExpense(${item.id})">Edit</button>
          <button onclick="deleteExpense(${item.id})">Delete</button>
        </td>
      </tr>
    `;
    expenseList.innerHTML += row;
  });
};

const deleteExpense = (id) => {
  const index = expenses.findIndex(exp => exp.id === id);
  if (index !== -1) {
    expenses.splice(index, 1);
    renderExpenses();
  }
};

const editExpense = (id) => {
  const expense = expenses.find(exp => exp.id === id);

  document.getElementById("title").value = expense.title;
  document.getElementById("amount").value = expense.amount;
  document.getElementById("category").value = expense.category;
  document.getElementById("date").value = expense.date;

  deleteExpense(id);
};