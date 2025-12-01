import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddExpense from './components/AddExpense'
import TotalExpense from './components/TotalExpense'
import ExpenseList from './components/ExpenseList'

function App() {

  const [darkMode, setDarkMode] = useState(false);
  const [expenses, setExpenses] = useState([])
  const [filterCategory, setFilterCategory] = useState("All");

  function addExpenses(data) {
    console.log("Recevied from AddExpenses:",data);
    setExpenses([...expenses, data])    
  }

  const filteredExpenses = expenses.filter((item) =>{
    if(filterCategory === "All") return true;

    return item.category === filterCategory;
  })

  return (
    <>
      {/* <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center sm:p-5  p-3"> */}
      <div className={`${darkMode ? "bg-gray-900" : "bg-gray-100 text-black"} w-full min-h-screen flex flex-col items-center sm:p-5 p-3`}>
        {/* <div className='bg-indigo-500 max-w-180 mb-3 w-full h-auto rounded-sm sm:mt-10 p-4 sm:p-7 flex flex-col gap-5'> */}
        <div className={`${darkMode ? "bg-gray-800" : "bg-indigo-500"} max-w-180 mb-3 w-full h-auto rounded-sm sm:mt-10 p-4 sm:p-7 flex flex-col gap-5`}>
          <div className='flex justify-between items-center'>
            <h1 className={`${darkMode ? 'text-white': 'text-black'} text-xl sm:text-3xl font-semibold`} >Expense Tracker</h1>
            {/* Modes */}
            <div className={`${darkMode ? 'bg-gray-400': 'bg-gray-100'} flex gap-3 justify-end items-center  p-1 rounded-3xl border-gray-400`}>
              {/* DARK */}
              <img
                className={`${darkMode ? "bg-indigo-500" : ""} size-8 sm:size-10 p-1 rounded-3xl cursor-pointer`}
                src="./dark.png"
                onClick={() => setDarkMode(true)}
                alt="Dark"
              />

              {/* LIGHT */}
              <img
                className={`${darkMode ? "" : "bg-indigo-500"} size-8 sm:size-10 p-1 rounded-3xl cursor-pointer`}
                src="./white.png"
                onClick={() => setDarkMode(false)}
                alt="Light"
              />
            </div>
          </div>
          {/* Header-Add Expense */}
          <div className='grid sm:grid-cols-2 gap-5'>
            <AddExpense addExpenses={addExpenses}/>
            <TotalExpense expenses={expenses} filterCategory={filterCategory} setFilterCategory={setFilterCategory}/>
          </div>

          {/* Expense List */}
          <div className='flex flex-col gap-2'>
            <h1 className={`${darkMode? 'text-white': 'text-black'} text-xl font-semibold`}  >Expense List</h1>
            <div className='flex flex-col gap-1.5'>

              {filteredExpenses.map((item, index) => (
                <ExpenseList key={index} expense={item}/>
              ))}
            </div>
          </div>

        </div>
          <h1 className='text-xs mb-1 text-gray-400'>©2025 All Rights Reserved</h1>
      </div>
    </>
  )
}

export default App
