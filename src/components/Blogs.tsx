import { PiHandsClappingBold } from "react-icons/pi";
import { FaRegComment } from "react-icons/fa";
import { Link } from "react-router-dom";

function Blog(){

        const stored = localStorage.getItem("new-blog")
        const blogs = stored ? JSON.parse(stored) :[];

    return(
        <div className="w-full justify-items-center mt-5">
            {blogs.map((item:any)=>{

                return(
                <div  key={blogs.index} className="w-200 mt-5 flex flex-col gap-4 border-b-1 border-gray-200 pb-4">
            
                    <Link to={`/${item.uuid}`} className="flex gap-20 w-200 items-top">
                        <div className="flex flex-col justify-between w-full">
                            <p className="text-2xl font-bold line-clamp-2">{item.Title}</p>
                            <p className="text-gray-700 line-clamp-1">{item.Sub_Title}</p>
                        </div>
                        <img src={item.imageUrl} className="w-60 h-30 rounded-sm"></img>
                    </Link>
                    <div className="w-full">
                        <div className="text-gray-700 w-[100%] flex justify-between">
                            <p className="flex items-center">Jan 11</p>
                            <p className="flex items-center gap-2 cursor-pointer"><PiHandsClappingBold/> 123</p>
                            <p className="flex items-center gap-2 cursor-pointer"><FaRegComment/> 12</p>
                        </div>
                    </div>
                    
                </div>
                )
            })}
        </div>
    )
}

export default Blog;