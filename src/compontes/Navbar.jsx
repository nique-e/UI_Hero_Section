 import React from 'react'
 
 const Navbar = () => {
   return (
     <div className='bg-gray-800 h-16 w-full'>
        <header className='absolute inset-x-0 top-0 z-50'>
            <nav aria-label='Global' className='flex items-center justify-between p-6 lg:p-8'>
            <div className='flex lg:flex-1 items-center justify-between'>
                <a href="#" className='-m-0.5'>
                    <span className='sr-only'>Your Company</span>
                    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="" class="h-8 w-auto" />
                </a>
                <div className='hidden lg:flex lg:gap-12'>
                <a href="#" className='font-bold text-white text-lg'>Home</a>
                <a href="#" className='text-lg/relaxed font-bold text-white'>About</a>
                <a href="#" className='text-lg/relaxed font-bold text-white'>Contact</a>
                <a href="#" className='text-lg/normal font-bold text-white'>Help</a> 
                </div>
            </div>
            </nav>
        </header>
       
     </div>
   )
 }
 
 export default Navbar
 