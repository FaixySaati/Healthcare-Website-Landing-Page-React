import React from 'react'
const steps = [
  {
    title: "Make An appointment",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    number: "01"
  },
  {
    title: "Consultation",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    number: "02"
  },
  {
    title: "Begin Your Treatment",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    number: "03"
  }
]

const TreatmentSteps = () => {
  return (
    <section className='flex flex-col justify-center items-center'>
      <div className='max-w-[1440px] w-full'>
    <div className='flex flex-col items-center text-center justify-center gap-[22px] '>
    <span>How it Works</span>  
    <h2>Your Path to Better Health, One Step at a Time</h2>
    </div>
    <div className='flex gap-[30px] pt-[60px] flex-wrap lg:flex-nowrap '>
        {steps.map((items,index)=>(
        <div className='bg-[#F0ECF7] rounded-2xl flex p-[24px] gap-[30px] flex-wrap flex-col flex-[40%]' key={index}>
        <div className='flex justify-between items-center'>
            <h3>{items.title}</h3>
            <p className='text-[#D9CFDF] text-[52px] '>{items.number}</p>
             </div>
        <div>
          <p>{items.text}</p>
          </div>
       </div>
        ))}
        
        </div>
    </div>
    </section>
  )
}

export default TreatmentSteps
