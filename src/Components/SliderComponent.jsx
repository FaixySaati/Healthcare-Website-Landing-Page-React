import React from 'react'
import SlickSlider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Slider = SlickSlider.default || SlickSlider;
console.log("SliderCard Value:", Slider);
console.log("SliderCard Type:", typeof Slider);

const SliderComponent = ({data,CardComponent}) => {
     if (!data || data.length === 0) return null;
    const defaultSettings={
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    arrows: false,
    dots:true,
    variableWidth:true,
    
   
    
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };
  console.log("TeamData:", data);

   
   
  return (
    <div className="w-full overflow-hidden">
    <div className="max-w-[1440px]">
      <Slider {...defaultSettings}>
      {data.map((items,index) => (
            <div key={index} className="flex px-[20px]" >
                <CardComponent {...items}/>
            </div>
      )
      )}
      </Slider>
    </div>
     </div>





  )
}
 
export default SliderComponent
