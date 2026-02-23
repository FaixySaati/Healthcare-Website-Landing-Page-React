import React from 'react'
import Button from './Button'

const Testimonials = () => {
  return (
    <section className='flex justify-center items-center'>
    <div className='max-w-[1440px]'>
    <div className='flex flex-col items-center justify-center'>
    <span>Testimonials</span>  
    <h2>Patient Experiences That Speak for Themselves</h2>
    </div>
    <div className='flex  items-center gap-[30px] pt-[60px]  '>
    <div className='w-1/2 hidden md:block'>
        <img className="w-[100%]" src="/images/Doctors-hear-patient-Experience.webp" alt="Doctors Enjoying while drinking Coffee"/>
    </div>
    <div className='w-full md:w-1/2'>
    <div className='flex gap-[8px]'>
        <img src="/images/prevslider.svg"/>
        <img src="/images/nextSlider.svg"/>
    </div>
    <div className='flex items-center gap-[12px] pt-[30px]'>
        <img src="/images/Ceo.webp" alt="ceo information"/>
        <div className='flex flex-col'>
            <span className='text-black font-medium'>John Doe</span>
            <p className='text-[14px] text-[#8E5ADA]'>Patient</p>
        </div>
    </div>
    <div className='pt-[25px] pb-[35px]'>
        <p className='whitespace-pre-wrap'>Ex maecenas orci potenti faucibus justo vitae dui suspendisse. Leo eleifend netus id; pulvinar phasellus dis. Consequat aliquet euismod eleifend venenatis lacus sollicitudin. Torquent purus efficitur eros turpis, neque proin. Praesent sem lacinia facilisi odio arcu ligula nunc, libero dui.</p>  
    </div>
      <Button text="View More Testimonials"/>
      </div>
      </div>
    </div>
    </section>
  )
  
}

export default Testimonials
