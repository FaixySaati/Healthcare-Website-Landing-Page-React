import React from "react"
const steps = [
  {
    title: "Certified and Experienced Medical Professionals",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    image:"/images/CertifiedProffessionals.svg"
  },
  {
    title: "Comprehensive Range of Services Under One Roof",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    image:"/images/ServicesUnderOneRoof.svg"
  },
  {
    title: "Commitment to Safety, Quality, and Innovation",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    image:"/images/SafetyInnovation.svg"
  }
]

 function OurCommitment(){
    return(
        <section className="bg-[#F0ECF7] justify-center flex">
          <div className="max-w-[1440px] flex gap-[82px] items-center justify-between ">
            <div>
            <div className="flex flex-col gap-[22px] ">
                <span>Why Choose Us</span>
                <h2>Your Health, Our Commitment to Excellence</h2>
            </div>
            <div className='flex flex-col gap-[25px] pt-[60px]'>
        {steps.map((items,index)=>(
        <div key={index} className=' flex gap-[10px] flex-col md:gap-[30px]'>
        <div className='flex justify-between items-center flex-row-reverse gap-[30px]  md:flex-row md:gap-[0px] lg:gap-[20px] xlgap-[0px]'>
            <h3 className="font-medium">{items.title}</h3>
            {/* <p className='text-[#D9CFDF] text-[52px] '>}</p> */}
            <img src={items.image}/>
             </div>
        <div className="border-b border-[#1A0B30] text-center md:text-left">
          <p className="text-[#1A0B30] font-light pb-[20px]">{items.text}</p>
          </div>
        
       </div>
        ))}
        
        </div>
        </div>
        <div className="hidden lg:block">
          <div>
          <img src="/images/DoctorsCommitmentToPateint.webp" alt="Doctor"/>
          </div>
          <div className="flex gap-[22px]">
            <div className="bg-black rounded-2xl mt-[20px] px-[48px] py-[38px] text-white" >
            <p className="text-[44px] text-white">99%</p>
            <h4 className="pt-[10px]">Satisfied Clients</h4>
            <p className="pt-[25px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <img className="mt-[-150px]" src="/images/opt-doctors.webp" alt="Opt Doctors"/>
          </div>
        </div>
        </div>
        </section>
    )
}
export default OurCommitment