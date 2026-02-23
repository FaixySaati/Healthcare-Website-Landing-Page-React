import Button from "./Button";

export default function BlogCard({ image, date, buttonText, text }) {
    return (
        <div className="flex flex-col  ">
            <div>
                <img src={image} />
            </div>
            <div className="flex text-[#8E5ADA] gap-[20px] text-[14px] pt-[15px]">
                <img src="./images/calendar.svg"/><p className="text-[#8E5ADA]">{date}</p>
            </div>
            <div className="flex items-center ">
                <p className="text-black font-medium lg:text-[22px] whitespace-pre-line pt-[20px] pb-[30px]">{text}</p>
            </div>
            <div className="flex ">
                <Button text={buttonText}/>
            </div>
        </div>
    )
}