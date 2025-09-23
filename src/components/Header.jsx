import React from 'react';

function Header() {
  return (
    <main className=''>
      <h2 className="  text-blue-500 text-center text-2xl font-bold " >
      My To do App
    </h2>
    <div className='h-10 w-10 bg-red-500 top-0 fixed '></div>
    <div className='bg-blue-500 w-full h-15 rounded-[10px]  border-amber-400 border-2 items-center justify-center flex my-4 p-2'>
      <p className='text-center font-mono font-bold text-[30px]'>A div</p>
    </div>
    <div className='flex justify-between'>
      <div className='bg-amber-600 w-16 h-16 rounded-full  '></div>
      <div className='bg-amber-600 w-16 h-16 rounded-full'></div>
      <div className='bg-amber-600 w-16 h-16 rounded-full'></div>
    </div>
    <div className='mt-3 gap-2 grid grid-cols-3 mb-10'>
      <div className='bg-green-500 h-10'></div>
      <div className='bg-green-500 h-10'></div>
      <div className='bg-green-500 h-10'></div>
    </div>

    <div className='w-full bg-yellow-300 p-2 items-center '>
      <h1>Anointed</h1>
      <ul className='flex gap-5 justify-end '>
        <li><a href="">Home</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Services</a></li>
        <li><a href="">Contact</a></li>
      </ul>
    </div>

    </main>
  );
}

export default Header;