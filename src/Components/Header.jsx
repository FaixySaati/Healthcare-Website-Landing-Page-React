import React from 'react'

const Header = () => {
  return (
    <div>
      <div className='bg-[#8E5ADA] hidden items-center justify-center py-[8px] md:flex gap-[30px]'>
          <div className='flex gap-[15px]'>
          <img src="/images/telephone.svg"/>
          <span className='text-[#FFFFFF]'>(+12)345-6789-1123</span>
          </div>
          <div className='flex gap-[15px]'>
          <img src="/images/mail.svg"/>
          <span className='text-[#FFFFFF]'>avida@mail.com</span>
          </div>
           <div className='flex gap-[15px]'>
          <img src="/images/address.svg"/>

          <span className='text-[#FFFFFF]'>Somewhere, Earth</span>
          </div>
      </div>
      <div className='flex justify-center bg-[#F0ECF7] py-[18px] px-[50px] w-full '>
        <div className='max-w-[1440px] flex items-center w-full justify-between mx-auto'>
      <div>
       <img src='/images/AvidaLogo.svg'/>
      </div>
      <div className='hidden xl:flex'>
       <ul className='capitalize flex gap-[40px] font-medium '>
        <li>
            <a href='#'>Home</a>
        </li>
        <li>
            <a href='#'>About us</a>
        </li>
        <li>
            <a href='#'>services</a>
        </li>
        <li>
            <a href='#'>appointment</a>
        </li>
        <li>
            <a href='#'>pages</a>
        </li>
        <li>
            <a href='#'>blog</a>
        </li>
        <li>
            <a href='#'>contact us</a>
        </li>
       </ul>
      </div> 
      <div className='flex gap-[6px]'>
       <img src='/images/pinterest.svg'/>
       <img src='/images/twitter.svg'/>
       <img src='/images/linkedin.svg'/>
      </div>
      </div>
    </div>
    </div>
  )
}

export default Header
