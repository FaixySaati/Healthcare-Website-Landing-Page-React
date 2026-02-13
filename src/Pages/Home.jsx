import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import Insight from '../Components/TwoRowTwoCol'
import OurTeam from '../Components/TwoRowTwoCol'
import OurOffer from '../Components/TwoRowTwoCol'
import Testimonials from '../Components/Testimonials'
import TreatmentSteps from '../Components/TreatmentSteps'
import OurCommitment from '../Components/OurCommitment'
import ContactInfo from '../Components/ContactInfo'
import WelcomePage from '../Components/WelcomePage'

const Home = () => {
  return (
    <div>
      <Header/> 
     <WelcomePage/>
      <div className='bg-[#F0ECF7]'>
      <OurOffer BadgeValue="OurTeam"
      title="Personalized Healthcare Solutions for Every Stage of Life"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
      buttonText="view More Services"
      ShowServicesCard={true}
      />
      </div>
      <OurCommitment/>
      <TreatmentSteps/>
       <OurTeam BadgeValue="OurTeam"
      title="Your Health in the Hands of Trusted Experts"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
      buttonText="view More Doctors"
      ShowTeamCard={true}
      />
      <ContactInfo/>
      <Testimonials/>
      <Insight BadgeValue="Insight"
      title="Your Source for Health Tips and Medical Insights"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
      buttonText="view blog more"
      ShowBlogCard={true}
      />
      <Footer/>
    </div>
  )
}

export default Home
