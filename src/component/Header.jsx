import React from 'react'
const Header = () => {
  return (
    <header className='py-8 h-font'>
      <div className='container mx-auto'>
        <div className='flex justify-between items-center'>
        
            <span className=' text-gradient font-semibold rounded  text-3xl'>
              SELAMAWIT</span>
            <h1 className=' text-3xl pl-5'>GETACHEW</h1>
          <a href='#work' className='linear font-semibold 
           rounded-full text-[17px] w-36  text-center  ' >
           See my Work  </a>
        </div>
      </div>
    </header>
  )
}

export default Header