import React from 'react'
import Button from './Button'


const OurDetails = () => {
    return (
        <section className='flex justify-center bg-[url("/images/bg-FirstSection.webp")] bg-cover bg-center relative'>
            <div className='max-w-[1440px] flex flex-wrap w-full items-center justify-between lg:flex-nowrap gap-[40px] xl:gap-[166px]'>
                <div className='w-full md:pb-[20px] lg:w-1/2 lg:pb-[0px]'>
                    <h1 className='text-[52px] font-medium'>Expert Medical Care and Resources for a Healthier Life</h1>
                    <p className='pt-[25px]'>Facilisis scelerisque commodo laoreet lacus felis dictum; nisl inceptos nascetur. Ornare natoque nisi vel erat aliquet pulvinar. Non penatibus lectus tempor; risus tellus aptent.</p>
                    <div className='flex gap-[25px] pt-[35px]'>
                        <Button text="Get Started " />
                        <Button image={true} text="(+12)345-6789-1123" variant="tertiary" />
                    </div>
                    <div className='flex gap-[24px] pt-[60px]'>
                        <div className='flex flex-col gap-[25px]'>
                            <div className='flex gap-[25px] items-center'>
                                <img src="/images/HealthyAdvice.svg" alt="Healthy Advice" />
                                <h4 className='font-medium'>Healthy Advice</h4>
                            </div>
                            <p>Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                        <div className='flex flex-col gap-[25px]'>
                            <div className='flex gap-[25px] items-center'>
                                <img src="/images/24-7Support.svg" />
                                <h4 className='font-semibold'>24/7 Support</h4>
                            </div>
                            <p>Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                    </div>
                </div>
                <div className='w-1/2 relative '>
                    <img src="/images/DoctorWithRating.webp" alt="OurDetailsImage" className='hidden lg:flex w-full' />
                    <div className="bg-white rounded-3xl pt-[15px] pl-[15px] pb-[11px] absolute z-2  bottom-[-92px] left-[10px] hidden lg:block lg:bottom-[131px] lg:left-[-32px]" >
                        <div className='flex gap-[13px]'>
                            <img src="/images/RatingStar.svg" alt="Star" />
                            <p className="font-bold">4.9 Clients Rating</p>
                            </div>
                        <div className='flex gap-[6px] pt-[16px]'>
                             <img src="/images/Client-1.svg" alt="Client-1" />
                             <img src="/images/Client-2.svg" alt="Client-2" />
                             <img src="/images/Clieent-3.svg" alt="Client-3" />
                                <img src="/images/Client-4.svg" alt="Client-4" />
                                <img src="/images/AddRating.svg" alt="AddRating" className='' />
                        </div>
                        
                    </div>
                    <div className="bg-[#8E5ADA] rounded-2xl p-[15px] text-white absolute z-2  left-[273px] top-[280px] xl:top-[443px] right-[-29px] xl:left-[393px] w-[40%] hidden  lg:w-auto lg:block" >
            <div className='flex gap-[15px] items-center'>
            <img src="/images/CertifiedCare.svg" alt="Certified Care" />
            <span className="text-[18px] text-white">Certified Care</span>
            </div>
            <p className="pt-[15px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
                </div>
            
            </div>
        </section>
    )
}

export default OurDetails
