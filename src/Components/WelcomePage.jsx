import React from 'react'
import Button from './Button'

const WelcomePage = () => {
    return (
        <section className='flex justify-center'>
            <div className='max-w-[1440px] w-full '>
                <div className='flex flex-col items-center justify-center text-center gap-[22px]'>
                    <span>Welcome To Avida</span>
                    <h2>Dedicated to Providing Quality Care for Every Patient</h2>
                </div>
                <div className='flex justify-between items-center pt-[20px] xl:pt-[60px]'>
                    <div className='xl:w-1/2 relative'>
                        <img src="/images/DoctorGreeting.webp" alt="WelcomePage" className='hidden xl:flex' />
                        <div className="bg-black hidden rounded-3xl text-center text-white flex gap-[10px] py-[10px] px-[10px] absolute xl:flex xl:z-2 xl:px-[50px] xl:py-[38px] xl:flex-col xl:gap-[0px] xl:bottom-[-70px] xl:left-[-50px] xl:w-auto" >
                            <h2 className=" text-white text-[32px] xl:text-[44px]">+500</h2>
                            <p className="pt-[10px] font-light">Consultations <br /> each month</p>
                            
                        </div>
                    </div>
                    <div className=' w-full text-center xl:w-1/2 xl:text-left'>
                        <h3>We Always Ensure Best Medical Treatment For Your Health</h3>
                        <p className='text-[#1A0B30] font-light pt-[25px]'>Natoque eget blandit tempor mauris nibh proin imperdiet quisque. Vivamus suspendisse adipiscing sagittis vivamus enim erat penatibus sagittis libero. Nascetur neque massa ipsum est ac. Dis platea porta tincidunt, ex magnis posuere cras ligula finibus.
                            <br />
                            <br />
                            Suspendisse ac tortor leo magna, metus suscipit justo. Hac eu sit pulvinar, quisque lacus interdum. Tincidunt laoreet neque per ridiculus cras libero nulla convallis.
                        </p>
                        <ul className='flex flex-col gap-[20px] pt-[25px] pb-[35px] items-center xl:items-start'>
                            <li className='flex items-center gap-[15px]'>
                                <span className='w-3 h-3 rounded-full bg-[#9A9A9A]'></span>
                                <span className='text-[#1A0B30] font-light '>We are committed to providing healthcare service</span>

                            </li>
                            <li className='flex items-center gap-[15px]'>
                                <span className='w-3 h-3 rounded-full bg-[#9A9A9A] '></span>
                                <span className='text-[#1A0B30] font-light'>Really know the true needs and expectations of patients</span>
                            </li>
                            <li className='flex items-center gap-[15px]'>
                                <span className='w-3 h-3 rounded-full bg-[#9A9A9A] '></span>
                                <span className='text-[#1A0B30] font-light'>State-of-the-Art Facilities and Technology</span>
                            </li>
                        </ul>
                        <div className='flex w-full justify-center xl:justify-start'>
                        <Button  text="Learn more" /></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WelcomePage
