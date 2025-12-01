import React, { useState } from 'react'




const AddExpense = ({ addExpenses }) => {

    const [title, setTitle] = useState('')
    const [amount,setAmount]= useState('')
    const [category,setCategory] = useState('')
    
    function addBtn() {

        if (!title || !amount){
            console.log("You forgot title or amount");
            return
            
        }
        const expenseData = {
            id: Date.now(),
            title: title,
            amount: Number(amount),
            category: category
        }

        console.log("Form submitted",expenseData);

        addExpenses(expenseData)
        setTitle('');
        setAmount('');
        setCategory('');

        
        
    }
    
  return (
    <div className='w-full h-auto bg-white rounded-md p-5 flex flex-col gap-4 '>
        <h1 className='text-xl font-semibold' >Add Expense</h1>
    <div className='flex flex-col gap-2 text-gray-500'>
        <div className='w-full h-auto space-y-0.5'>
            <h2 className='text-sm font-semibold'>Title</h2>
            <input className='w-full outline-none border-2 border-gray-300 rounded-md p-1' onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder='Enter title' />
        </div>
        
        <div className='flex w-full gap-5 '>
            <div className='space-y-0.5 w-full'>
                <h2 className='text-sm font-semibold'>Amount</h2>
                <input className='w-full outline-none border-2 border-gray-300 rounded-md p-1' onChange={(e) => setAmount(e.target.value)} value={amount} placeholder='Enter amount' type="number" required  />
            </div>
            <div className='space-y-0.5 w-full'>
                <h2 className='text-sm font-semibold'>Category</h2>
                <select className='w-full p-1 outline-none border-2 border-gray-300 rounded-md' onChange={(e) => setCategory(e.target.value)} value={category} name="" id="">
                    <option  value="">select</option>
                    <option  value="Food">Food</option>
                    <option  value="Shopping">Shopping</option>
                    <option  value="Travel">Travel</option>
                    <option  value="Bills">Bills</option>
                    <option  value="Others">Others</option>
                </select>
            </div>
        </div>
    </div>
       {/* Botton */}
        <button onClick={addBtn} className='cursor-pointer bg-indigo-600 text-white font-semibold p-2 rounded-md w-full'>Add Expense</button>
    </div>
  )
}

export default AddExpense
