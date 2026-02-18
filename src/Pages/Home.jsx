import React from 'react'
import './Home.css'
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
import OurDetails from '../Components/OurDetails'
import HospitalSatisfaction from '../Components/HospitalSatisfication'
import HospitalInfo from '../Data/HospitalInfoemation'
import AppointmentForm from '../Components/AppointmentForm'

const Home = () => {
  return (
    <div className='p-0 m-O home'>
      <Header />
      <OurDetails />
      {/* <div className='pb-[120px]'>
        <div className='bg-[#8E5ADA] rounded-2xl px-[25px] py-[50px] absolute z-2 flex gap-[30px] top-[1150px] left-[50%] translate-x-[-50%]  w-[1440px]'>
          {HospitalInfo.map((info, index) => (
            <HospitalSatisfaction key={index} image={info.image} number={info.number} title={info.title} text={info.text} />
          ))}
        </div>
      </div> */}
      {/* <WelcomePage /> */}
      {/* <div className='bg-[#F0ECF7]'>
        <OurOffer BadgeValue="OurTeam"
          title="Personalized Healthcare Solutions for Every Stage of Life"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
          buttonText="view More Services"
          ShowServicesCard={true}
        />
      </div> */}
      <AppointmentForm />
      {/* <OurCommitment /> */}
      {/* <TreatmentSteps /> */}
      {/* <OurTeam BadgeValue="OurTeam"
        title="Your Health in the Hands of Trusted Experts"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
        buttonText="view More Doctors"
        ShowTeamCard={true}
      /> */}
      {/* <ContactInfo />
      <Testimonials /> */}
      {/* <Insight BadgeValue="Insight"
        title="Your Source for Health Tips and Medical Insights"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
        buttonText="view blog more"
        ShowBlogCard={true}
      /> */}
      {/* <Footer /> */}
    </div>
  )
}

export default Home
