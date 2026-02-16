import React from 'react'
import Button from './Button'

const AppointmentForm = () => {
    return (
        <div className='bg-[#8E5ADA] flex justify-center pt-[100px] px-[50px]'>
            <div className='text-white flex justify-start justify-between max-w-[1440px]  w-full relative'>
                <div className='w-1/2'>
                    <span className='text-white'> Appointment</span>
                    <h2>Schedule Your Care with Our Certified Experts</h2>
                    <div className='bg-white rounded-2xl w-[531px] h-[500px] flex flex-wrap p-[30px] gap-[18px]'>
                        <input type="text" placeholder='Name' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Name.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-[48%]' />
                        <input type="Email" placeholder='Email' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Email-01.svg)] bg-no-repeat bg-[position:15px] pl-[50px] w-[48%]' />
                        <input type="tel" placeholder='Telephone' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/telephone-01.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-[48%]' />
                        <input type="number" placeholder='Number' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Number.svg)] bg-no-repeat bg-[position:15px] w-[48%] pl-[40px]' />
                        <input type="date" placeholder='Date' 
                        className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Date.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-[48%] [&::-webkit-calendar-picker-indicator]:opacity-0' />

                        <input type="text" placeholder='Gender' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF]  w-[48%]' />
                        <input type="text" placeholder='Services' className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/Name.svg)] bg-no-repeat bg-[position:15px] pl-[40px] w-full' />
                        <textarea placeholder='Message' rows="4" className=' p-[10px] rounded-3xl border border-[#D9CFDF] text-[#D9CFDF] bg-[url(/images/message.svg)] bg-no-repeat bg-[position:10px_13px] w-full h-[115px] pl-[36px]' ></textarea>
                        <Button text="Make Appointment" className="w-full" />
                    </div>
                </div>
                {/* second */}
                <div>
                    <img src="images/DoctorShowingForm.webp" alt="DoctorShowingForm" className='w-full mt-[94px] ml-[12px]' />
                </div>
                <div className='bg-white rounded-2xl w-[316px] h-auto  text-black py-[30px] px-[25px] absolute ml-[1100px] mt-[-43px]'>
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
    )
}

export default AppointmentForm
