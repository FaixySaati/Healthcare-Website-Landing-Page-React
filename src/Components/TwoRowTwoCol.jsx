import React from 'react'
import Button from './Button'
import BlogData from '../Data/BlogData'
import BlogCard from './BlogPost'
import TeamData from '../Data/TeamData'
import TeamCard from '../Components/TeamCard'
import ServiceData from '../Data/Services'
import ServicesCard from '../Components/ServicesCard'

const TwoRowTwoCol = ({BadgeValue,title,text,buttonText,ShowBlogCard,ShowTeamCard,ShowServicesCard}) => {
  return (
    <section className='flex justify-center'>
    <div className='flex flex-col items-center max-w-[1440px]'>
    <div className='flex justify-between gap-[153px] items-center pb-[60px]'>
      <div className='flex flex-col gap-[22px]'>
      <span className=''>{BadgeValue}</span>
      <h2 className='text-[40px] font-medium'>{title}</h2>
      </div>
      <div className='flex flex-col items-start gap-[35px]'>
        <p>{text}</p>
        <Button text={buttonText}/>
      </div>
    </div>
    {/* blogCard */}
    {ShowBlogCard && <div className='flex gap-[28px]'>
       { BlogData.map((items,index)=>(
        <div key={index} className='flex'>
         <BlogCard {...items}/>
         </div>
       ))
       }
        </div>  
        }
    {/* TeamCard */}
    {ShowTeamCard && <div className='flex gap-[29px]'>
      {TeamData.map((items,index)=>(
        <div className='' key={index}>
          <TeamCard {...items}/>
          </div>
    ))}
    </div>}

    {/*  */}
    {ShowServicesCard && <div className='flex gap-[28px]'>
      {ServiceData.map((items,index)=>(
        <div className='' key={index}>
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
