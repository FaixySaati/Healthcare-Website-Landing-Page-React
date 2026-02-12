// import {motion} from  "framer-motion"
export default function Button({text,Link,variant}){
  const variants={
    primary:"bg-[#8E5ADA] text-white",
    secondary:"bg-white text-black"
  } ;
  const selectedVariant=variants[variant]|| variants.primary;
return(
    <>
     <button 
     className={`flex gap-[8px] font-medium whitespace-nowrap capitalize items-center ${selectedVariant} rounded-3xl px-[25px] py-[10px]`}>
        {text}
        </button>
    </>
)
}