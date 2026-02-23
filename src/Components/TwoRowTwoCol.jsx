import React from 'react'
import Button from './Button'
import BlogData from '../Data/BlogData'
import BlogCard from './BlogPost'
import TeamData from '../Data/TeamData'
import TeamCard from '../Components/TeamCard'
import ServiceData from '../Data/Services'
import ServicesCard from '../Components/ServicesCard'
import Slider from '../Components/SliderComponent'

const TwoRowTwoCol = ({BadgeValue,title,text,buttonText,ShowBlogCard,ShowTeamCard,ShowServicesCard,ShowSlider}) => {
  return (
    <section className='flex justify-center'>
    <div className='flex flex-col items-center max-w-[1440px] w-full '>
    <div className='flex justify-between flex-col items-center text-center pb-[60px] md:gap-[153px] md:flex-row md:text-left'>
      <div className='flex flex-col gap-[22px]'>
      <span className=''>{BadgeValue}</span>
      <h2 className='text-[40px] font-medium'>{title}</h2>
      </div>
      <div className='flex flex-col text-center items-start gap-[35px] md:text-left'>
        <p>{text}</p>
        <div className='flex w-full justify-center md:justify-start'>
        <Button text={buttonText} className=""/></div>
      </div>
    </div>
    {/* blogCard */}
    {ShowBlogCard && <div className='flex gap-[28px]  flex-wrap lg:flex-nowrap lg:w-full'>
       { BlogData.map((items,index)=>(
        <div key={index} className='flex flex-[46%] '>
         <BlogCard {...items}/>
         </div>
       ))
       }
        </div>  
        }
    {/* TeamCard */}
    {/* {ShowTeamCard && <div className='flex gap-[29px] flex-wrap  xl:flex-nowrap xl:w-full'>
      {TeamData.map((items,index)=>(
        <div className='' key={index}>
          <TeamCard {...items}/>
          </div>
    ))}
    </div>} */}
    {ShowSlider && 
    <div className="pt-[20px] flex  w-full">
      <Slider data={TeamData} CardComponent={TeamCard} /></div>}

    {/*  */}
    {ShowServicesCard && <div className='flex gap-[28px] flex-wrap  lg:flex-nowrap lg:w-full'>
      {ServiceData.map((items,index)=>(
        <div className='flex-auto md:flex-[40%] lg:flex-auto' key={index}>
      <ServicesCard {...items}/>
      </div>
    ))}
      
      </div>
}
    </div>
    </section>
  )
}

export default TwoRowTwoCol
