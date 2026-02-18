import React from 'react'
import Button from './Button'

const AppointmentForm = () => {
    return (
        <div className='bg-[#8E5ADA] flex justify-center py-[20px] px-[20px] md:py-[100px] px-[50px] lg:px-[50px] '>
            <div className='text-white flex max-w-[1440px] flex-wrap gap-[22px] lg:flex flex-row justify-between xl:flex-nowrap gap-[0px]'>
                <div className='lg:w-1/2 '>
                    <span className='text-white'>Appointment</span>
                    <h2 className='pb-[31px] '>Schedule Your Care with Our Certified Experts</h2>
                    <div className='bg-white rounded-2xl flex flex-wrap h-auto  p-[30px] gap-[18px] md:w-[531px] h-[500px]'>
                        <input type="text" placeholder='Name' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Name.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-full md:w-[48%]' />
                        <input type="Email" placeholder='Email' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Email-01.svg)] bg-no-repeat bg-[position:15px] pl-[50px] w-full md:w-[48%]' />
                        <input type="tel" placeholder='Telephone' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/telephone-01.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-full md:w-[48%]' />
                        <input type="number" placeholder='Number' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Number.svg)] bg-no-repeat bg-[position:15px] w-full md:w-[48%] pl-[40px]' />
                        <input type="date" placeholder='Date' 
                        className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Date.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-full md:w-[48%] [&::-webkit-calendar-picker-indicator]:opacity-0' />

                        <input type="text" placeholder='Gender' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF]  w-full md:w-[48%]' />
                        <input type="text" placeholder='Services' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Name.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-full' />
                        <textarea placeholder='Message' rows="4" className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/message.svg)] bg-no-repeat bg-[position:10px_13px] w-full h-[115px] pl-[36px]' ></textarea>
                        <Button text="Make Appointment" className="w-full" />
                    </div>
                </div>
                {/* second */}
                <div className='flex '>
                    <div className='hidden lg:hidden xl:flex'>
                    <img src="images/DoctorShowingForm.webp" alt="DoctorShowingForm" className='w-full mt-[94px] ml-[12px]' />
                </div>
                <div className='bg-white rounded-2xl text-black py-[30px] px-[25px] w-full h-auto lg:w-[316px] h-[676px] mb-[0px]'>
                    <div className='flex flex-col'>
                        <h3 className=''>Work Hours</h3>
                        <p className='pt-[20px] text-[#1A0B30] font-extralight'>Lorem ipsum dolor sit amet, consec tetur adipiscing elit.</p>
                        <div className='flex gap-[24px] flex-col pt-[60px]'>
                            <div className='flex justify-between'>
                                <p>Monday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Tuesday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Wednesday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Thursday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Friday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Saturday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                            <div className='flex justify-between'>
                                <p>Sunday</p>
                                <p>9:00 AM - 5:00 PM</p>
                            </div>
                        </div>
                        <p className='pt-[25px] pb-[48px]'>24*7 Emergency Care Open</p>
                        <Button text="Contact Us" className="w-full " />
                    </div>

                </div>
                </div>
            </div>

        </div>
    )
}

export default AppointmentForm
