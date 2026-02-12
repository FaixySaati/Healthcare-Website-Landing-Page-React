import React from 'react'

const TeamCard = ({image,Name,Profession}) => {
  return (
    <div className='bg-[#D9CFDF] rounded-3xl w-auto '>
    <div style={{backgroundImage:`url(${image})`}}
    className="bg-no-repeat bg-contain bg-center rounded-3xl h-[308px] w-auto">
        <div>
           
         <div className='flex ml-[300px] pr-[10px] pt-[10px]'>
            <div className='flex flex-col gap-[8px] w-[100%]'>
            <img className="" src="/images/Facebookfilled.svg"/>
            <img className="" src="/images/twitter.svg"/>
            <img className="" src="/images/linkedin.svg"/>
          
         </div>
        
         </div>
         
        </div>
      <div className="bg-[#8E5ADA] mt-[60px] ml-[14px] w-[90%] h-auto flex flex-col items-center justify-center rounded-2xl text-white gap-[15px] px-[20px] py-[20px]">
        <div className="text-center">
        <h4 className="text-[22px] font-semibold">{Name}</h4>
        <span className="text-[16px]  text-white">{Profession}</span>
        </div>
        <div className=' bg-white w-40 h-1 '>

        </div>
      </div>
    </div>
    </div>
  )
}

export default TeamCard
