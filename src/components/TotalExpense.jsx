import React from 'react'



export default function TotalExpense({ expenses,filterCategory ,setFilterCategory }) {

  const total = expenses.reduce((sum,item) => {
    return sum + item.amount
  },0)


  

  return (
    <div className='w-full h-auto grid grid-rows-2 gap-5'>
        <div className='bg-white rounded-md flex flex-col items-center sm:items-start  justify-center sm:pl-5 p-2 gap-1 sm:gap-4'>
            <h1 className='text-xl font-semibold'>Total Expense</h1>
            <h1 className='text-3xl font-bold'>₹{total}</h1>
        </div>

        <div className='bg-white rounded-md flex flex-col justify-center pl-5 pr-5 p-2 gap-1.5'>
            <h1 className='font-semibold'>Filter by category</h1>
            <select

                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className='w-full p-1 outline-none border-2 border-gray-300 rounded-md  ' name="" id="">
                <option value="All">All</option>
                <option  value="Food">Food</option>
                <option  value="Shopping">Shopping</option>
                <option  value="Travel">Travel</option>
                <option  value="Bills">Bills</option>
                <option  value="Others">Others</option>
            </select>
        </div>
    </div>
  )
}
