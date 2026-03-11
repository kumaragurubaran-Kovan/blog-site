import { useParams } from "react-router-dom";

function BlogDetails(){
    const { uuid } = useParams();

    const stored = localStorage.getItem("new-blog")
    const blogs = stored ? JSON.parse(stored) :[];

    const blog = blogs.find((item:any) => item.uuid === uuid);
    console.log("URL UUID:", uuid);
    console.log("Blog UUID:", blog.uuid);
    
    if (!blog) {
        return <p>Blog not found</p>;
    }

    const blogFiltered = blogs.filter((blogFilter:any) => blogFilter.uuid == uuid);
    console.log("blog filtered",blogFiltered)

    return(
        <div className="w-full justify-items-center mt-5">
            {blogFiltered.map((item:any)=>{
                console.log(item.imageurl)
                
                return(
                <div  key={item.uuid} className="w-200 mt-5 flex flex-col gap-4 pb-4">
                    <div>

                        <img src={item.imageUrl}  className="w-full h-auto rounded-sm"></img>
                        <div className="py-4 border-y-1 border-gray-200">
                            <p className="text-2xl font-semibold">
                                {item.Title}
                            </p>
                            <p className="text-lg font-regular mt-4">
                                {item.Sub_Title}
                            </p>
                        </div>
                        <p className="font-regular mt-4">
                            {item.BlogContent}
                        </p>
                    </div>                    
                </div>
                )
            })}
        </div>
    )
}


export default BlogDetails;