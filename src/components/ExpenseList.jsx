import React from 'react'
import { useState } from 'react'



export default function ExpenseList({ expense })  {


  return (
    <div className='grid grid-cols-3 w-full  items-center bg-white p-2 rounded-sm pl-3 pr-3 font-semibold'>
        <h1 className='w-full capitalize'>{expense.title}</h1>

        <h1 className='w-full capitalize flex justify-center'>{expense.category}</h1>

        <div className='w-full flex justify-end gap-4 items-center'>
            <h1>₹{expense.amount}</h1>
            <img className='size-5 ' src="./deleteButton.png" alt="Delete" />
        </div>
    </div>
  )
}


