import { useState, useEffect } from "react";
import "./ExpenseTracker.css";

function ExpenseTracker() {

const [expenses,setExpenses] = useState([]);
const [form,setForm] = useState({
category:"Seeds",
amount:"",
note:""
});


// LOAD DATA
useEffect(()=>{
const saved = localStorage.getItem("farmerExpenses");
if(saved){
setExpenses(JSON.parse(saved));
}
},[]);


// SAVE DATA
useEffect(()=>{
localStorage.setItem("farmerExpenses",JSON.stringify(expenses));
},[expenses]);


// HANDLE INPUT
const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};


// ADD EXPENSE
const addExpense=()=>{

if(!form.amount) return;

const newExpense={
id:Date.now(),
category:form.category,
amount:Number(form.amount),
note:form.note
};

setExpenses([newExpense,...expenses]);

setForm({
category:"Seeds",
amount:"",
note:""
});

};


// DELETE
const deleteExpense=(id)=>{
setExpenses(expenses.filter(e=>e.id!==id));
};


// TOTAL
const total = expenses.reduce((acc,e)=>acc+e.amount,0);


return (

<div className="expense-card">

<h2>💸 Farmer Expense Tracker</h2>


{/* FORM */}
<div className="expense-form">

<select name="category" value={form.category} onChange={handleChange}>
<option>Seeds</option>
<option>Fertilizer</option>
<option>Diesel / Tractor</option>
<option>Labour</option>
<option>Irrigation</option>
<option>Equipment</option>
<option>Other</option>
</select>

<input
name="amount"
type="number"
placeholder="Amount ₹"
value={form.amount}
onChange={handleChange}
/>

<input
name="note"
placeholder="Note (optional)"
value={form.note}
onChange={handleChange}
/>

<button onClick={addExpense}>
Add Expense
</button>

</div>


{/* TOTAL */}
<div className="expense-total">
Total Expense: ₹{total}
</div>



{/* LIST */}
<div className="expense-list">

{expenses.length===0 && (
<p className="empty">
No expenses added yet.
</p>
)}

{expenses.map(e=>(
<div key={e.id} className="expense-item">

<div>
<h4>{e.category}</h4>
<p>{e.note}</p>
</div>

<div className="right">
<strong>₹{e.amount}</strong>

<button onClick={()=>deleteExpense(e.id)}>
Delete
</button>

</div>

</div>
))}

</div>

</div>
);
}

export default ExpenseTracker;
