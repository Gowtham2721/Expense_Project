import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [editId, setEditId] = useState(null);

  //  Confirmation states
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showUpdateConfirm, setShowUpdateConfirm] = useState(false);

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const res = await axios.get("/api/expenses/");
      if (Array.isArray(res.data)) {
        setExpenses(res.data);
      } else if (res.data && Array.isArray(res.data.results)) {
        setExpenses(res.data.results);
      } else {
        console.error("Unexpected API response format:", res.data);
        setExpenses([]);
      }
    } catch (err) {
      console.error("Error fetching expenses:", err);
      setExpenses([]);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Submit new or update expense
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // Show confirmation before updating
      setShowUpdateConfirm(true);
    } else {
      createExpense();
    }
  };

  // Create new expense
  const createExpense = async () => {
    try {
      await axios.post("/api/expenses/", {
        date,
        time,
        cost: amount,
        item_description: title,
      });
      fetchExpenses();
      resetForm();
    } catch (err) {
      console.error("Error creating expense:", err.response ? err.response.data : err);
    }
  };

  // Confirm and update expense
  const confirmUpdate = async () => {
    try {
      await axios.put(`/api/expenses/${editId}/`, {
        date,
        time,
        cost: amount,
        item_description: title,
      });
      fetchExpenses();
      resetForm();
      setShowUpdateConfirm(false);
    } catch (err) {
      console.error("Error updating expense:", err.response ? err.response.data : err);
    }
  };

  // Reset form fields
  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setAmount("");
    setDate("");
    setTime("");
  };

  // Delete confirmation
  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/expenses/${deleteId}/`);
      fetchExpenses();
      setShowConfirm(false);
      setDeleteId(null);
    } catch (err) {
      console.error("Error deleting expense:", err);
    }
  };

  const handleEdit = (expense) => {
    setEditId(expense.id);
    setTitle(expense.item_description);
    setAmount(expense.cost);
    setDate(expense.date);
    setTime(expense.time);
  };

  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <form className="expense-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Item description"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Cost"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />
        <button type="submit">{editId ? "Update Expense" : "Add Expense"}</button>
      </form>

      <h2>Expenses</h2>
      {expenses.length === 0 ? (
        <p className="no-expenses">No expenses added yet.</p>
      ) : (
        <table className="expense-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Description</th>
              <th>Cost</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => {
              const formattedDate = expense.date
                ? expense.date.split("-").reverse().join("-")
                : "";

              return (
                <tr key={expense.id}>
                  <td>{formattedDate}</td>
                  <td>{expense.time}</td>
                  <td>{expense.item_description}</td>
                  <td>
                    ₹
                    {Number(expense.cost).toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(expense)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => confirmDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {/* Delete Confirmation */}
      {showConfirm && (
        <div className="confirm-popup">
          <div className="are-you-sure">
            <p>Are you sure you want to delete?</p>
            <button className="yes-btn" onClick={handleDelete}>
              Yes
            </button>
            <button className="no-btn" onClick={() => setShowConfirm(false)}>
              No
            </button>
          </div>
        </div>
      )}

      {/* Update Confirmation */}
      {showUpdateConfirm && (
        <div className="confirm-popup">
          <div className="are-you-sure">
            <p>Are you sure you want to update this expense?</p>
            <button className="yes-btn" onClick={confirmUpdate}>
              Yes
            </button>
            <button className="no-btn" onClick={() => setShowUpdateConfirm(false)}>
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
