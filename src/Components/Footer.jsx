
import React from 'react'
import Button from './Button'

const Footer = () => {
  return (
    <footer>
      <div className='bg-[url(/images/footer-Background-image.webp)] bg-cover w-full flex justify-center '>
      <div className='max-w-360 py-25 justify-between w-full px-[20px] md:px-[50px]'>
        <div className='flex items-start  gap-[20px] flex-col lg:flex-row lg:gap-[30px] lg:justify-between lg:items-center'>
      <div className='flex items-center justify-center text-white gap-4.25'>
      <img src="/images/mailfilled.svg"/>
      <div className='flex flex-col items-start'>
      <h3>Subscribe to Our Newsletter</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,<br/>luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
      </div>
      </div>
      <div className='bg-white rounded-3xl flex items-center p-0.75 '>
        <div className='flex gap-[10px]'>
        <img className='ml-[15px]' src="/images/mailBoxOutline.svg"/>
        <input id="Email" type="email" placeholder="Email"/>
        </div>
        <Button text="Subscribe"/>
      </div>
      </div>
      </div>
      </div>
      <div className='bg-[url(/images/footerbackground2.webp)] bg-cover flex justify-center text-white pb-[70px]'>
      <div className='max-w-360 w-full justify-between px-[20px] md:px-[50px]'>
      <div className='pt-25 flex gap-20 pb-23.75  md:justify-between flex-wrap xl:flex-nowrap '>
      {/* frst */}
       <div className='flex flex-col w-[90%] justify-center md:justify-start xl:flex-[32%] gap-6.25 md:items-start  items-center md:w-auto'>
      <img src="/images/Logo-2.svg" className='w-[100%]'/>
      <p className='pb-2.5 text-center md:text-left'>Lorem ipsum dolor sit amet,<br/> consectetur adipiscing elit. Ut elit <br/> tellus, luctus nec ullamcorper mattis,<br/> pulvinar dapibus leo.</p>
      <Button text="make appointment" variant="secondary"/>
       </div>
       {/* 2nd */}
        <div className='flex flex-col xl:flex-[16%] gap-3.75 ml-[40px]'>
      <h4>Services</h4>
      <ul className='flex flex-col gap-3.75 whitespace-nowrap'>
        <li>
            <a href="#">Pharmacy Services</a>
        </li>
        <li>
            <a href="#">Surgical Services</a>
        </li>
        <li>
            <a href="#">Cardiology Services</a>
        </li>
        <li>
            <a href="#">Dental Services</a>
        </li>
        <li>
            <a href="#">Primary Care</a>
        </li>
        <li>
            <a href="#">Specialty Care</a>
        </li>
         <li>
            <a href="#">Pediatric Care</a>
        </li>
         <li>
            <a href="#">Mental Health</a>
        </li>
      </ul>
       </div>
       {/* third */}
        <div className='flex flex-col xl:flex-[16%] gap-3.75 ml-[40px]'>
      <h4>Quick Links</h4>
      <ul className='flex flex-col gap-3.75'>
        <li>
            <a href="#">About Us</a>
        </li>
        <li>
            <a href="#">Services</a>
        </li>
        <li>
            <a href="#">Our Doctor</a>
        </li>
        <li>
            <a href="#">Contact Us</a>
        </li>
        <li>
            <a href="#">FAQs</a>
        </li>
      </ul>
       </div>
       {/* forth */}
        <div className='flex flex-col xl:flex-[16%] gap-3.75 ml-[40px]'>
      <h4>Social Media</h4>
      <div className='flex flex-col gap-3.75'>
       <div className='flex gap-2.5'>
            <img src="/images/pinterest-2.svg"/>
            <a href="#">Pinterest</a>
        </div>
        <div className='flex gap-2.5'>
             <img src="/images/x-twitter2.svg"/>
            <a href="#">X Twitter</a>
        </div>
        <div className='flex gap-2.5'>
             <img src="/images/linkedin-2.svg"/>
            <a href="#">Linkedin</a>
        </div>
       </div>
       </div>
       {/* fifth */}
        <div className="flex flex-col xl:flex-[20%] whitespace-nowrap gap-6.25">
            <div className='flex gap-2.5'>
                        <img src="/images/telephonefilled.svg" alt="telephone"/>
                        <div className='flex flex-col gap-[5px]'>
                           <h4>Phone Number</h4>
                           <a href="#">(+12)345-6789-1123</a>
                        </div>
            </div>
             <div className='flex gap-2.5'>
                        <img src="/images/mailFilled2.svg" alt="mail"/>
                        <div className='flex flex-col gap-[5px]'>
                           <h4>Mail Address</h4>
                           <a href="#">avida@mail.com</a>
                        </div>
            </div>
             <div className='flex gap-2.5'>
                        <img src="/images/addressfilled.svg" alt="address"/>
                        <div className='flex flex-col gap-[5px]'>
                           <h4>Head Office</h4>
                           <a href="#">Somewhere, Earth</a>
                        </div>
            </div>
            </div>
      </div>
      {/* last */}
      <div className='w-full h-0.5 bg-white '>
      <div className='flex justify-between pt-6.25  '>
      <div>
       <p>Avida © 2024 All Rights Reserved by FoxCreation</p>
      </div>
      <div>
        <ul className='flex gap-6.25'>
            <li>
                <a href='#'>Terms & Service</a>
            </li>
            <li>
                <a href='#'>Privacy Policy</a>
            </li>
        </ul>
      </div>
      </div>
      </div>
      </div>
    </div>
    
    
    </footer>
  )
}

export default Footer