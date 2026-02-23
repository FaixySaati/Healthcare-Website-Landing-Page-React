import React from 'react'
import Button from './Button'

const ContactInfo = () => {
  return (
    <div className='bg-[url(/images/ContactInformation.webp)] bg-fill bg-no-repeat h-[727px] flex justify-center '>
    <div className='max-w-[1440px] bg-center flex justify-center lg:justify-end items-center w-full lg:pr-[80px] px-[20px]'>
        <div className='text-white flex flex-col items-end max-w-[557px] h-[258px] text-center lg:text-right '>
      <h2>Take the First Step to Better Health Today</h2>
      <p className='text-light text-[#FFFFFF] pt-[25px] pb-[35px]'>Consequat vitae dis elit venenatis aliquam id porta duis. Penatibus sem libero sit arcu sem porta et. Arcu ut nisl habitant himenaeos himenaeos rutrum; donec adipiscing.</p>
      <div className="flex w-full justify-center lg:justify-end"><Button text="Contact Us now" variant="secondary" /></div>
    </div>
    </div>
    </div>
  )
}

export default ContactInfo
