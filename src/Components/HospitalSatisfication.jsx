import React from 'react'

const HospitalSatisfication = ({image,number,title,text}) => {
  return (
    <div className='w-[40%]'>
      <div className='flex items-center gap-[15px] '>
        <img src={image} className='w-[70px]'/>
        <div className='flex flex-col gap-[15px]'>
            <h2 className='text-container'>{number}</h2>
            <span className='text-white'>{title}</span>
        </div>
      </div>
        <p className='text-white leading-[24px] pt-[25px]'>{text}</p>
    </div>
  )
}

export default HospitalSatisfication
