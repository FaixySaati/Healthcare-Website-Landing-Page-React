import React from 'react'

const ServicesCard = ({image,Title,Text}) => {
  return (
    <div className='bg-white rounded-2xl px-[10px] py-[30px] flex '>
      <div className='flex flex-col items-center text-center'>
       <img className="w-[20%]" src={image}/>
       <h4 className='pt-[15px]'>{Title}</h4>
       <p className='pt-[10px] pb-[25px]'>{Text}</p>
       <a className="flex gap-[5px]  text-[#8E5ADA] items-center justify-center" href='#'>Learn More<img src="/images/learnMore.svg"/></a>
      </div>
    </div>
  )
}

export default ServicesCard
