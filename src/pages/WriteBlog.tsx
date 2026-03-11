import { useState, useRef } from 'react';
import Header from '../components/Header';
import { v4 as uuidv4 } from "uuid";

function WriteBlog(){

    const [newBlog, setNewBlog] = useState([])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const stored = localStorage.getItem("new-blog")
        const parsedstore = stored ? JSON.parse(stored) :[];
        const updatedblog = [...parsedstore, newBlog]
        localStorage.setItem('new-blog', JSON.stringify(updatedblog))
    };

    const handleChange = (e:any) => {
        const name = e.target.name
        const value = e.target.value
        {/*if(name == "Title"){
            setNewBlog((previousState:any)=>{
                // console.log('prev state',previousState)
                console.log("if true 1st")
                return{
                    ...previousState,
                    [name]:value,
                }
            })

            const slug = value
            .toLowerCase()
            .replace(/ /g, "-")
            .replace(/[^\w-]+/g, "");

            setNewBlog((previousState:any)=>{
                // console.log('prev state',previousState)
                name = "slug"
                value = slug
                console.log("if true 2nd")
                return{
                    ...previousState,
                    [name]:value,
                }
            })
        }
        else{
            // console.log("Current",name,value)
            setNewBlog((previousState:any)=>{
                // console.log('prev state',previousState)
                return{
                    ...previousState,
                    [name]:value,
                }
            })
        }*/}
        setNewBlog((previousState:any)=>{
            // console.log('prev state',previousState)
            return{
                ...previousState,
                [name]:value,
            }
        })
        // console.log('updated newblog',newBlog)
    }

    const [image, setImage] = useState("");
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const uploadImage = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "blog_upload");
        formData.append("folder", "Blog");

        const res = await fetch(
            "https://api.cloudinary.com/v1_1/dlpkw2iyp/image/upload",
            {
            method: "POST",
            body: formData,
            }
        
        );

        const data = await res.json();
        setImage(data.secure_url);
        
        setNewBlog((prev:any) => ({
            ...prev,
            imageUrl: data.secure_url,
            uuid: uuidv4()
        }));
    };

    const openFilePicker = () => {
    fileInputRef.current?.click();
    };

    return(
        <>
            <Header/>
            <div className='w-full flex flex-col items-center'>
                <form className="w-[60%] flex flex-col items-right m-4 gap-2" onSubmit={handleSubmit}>
                    {/* <ImageUpload setImageUrl={setImageUrl}/> */}
                    <input
                        required
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                        if (e.target.files) {
                            uploadImage(e.target.files[0]);
                        }
                        }}
                        
                        name="imageUrl"
                    />

                    <div
                        onClick={openFilePicker}
                        className="w-[100%] border-2 border-dashed border-gray-300 
                        rounded-lg p-8 text-center cursor-pointer
                        hover:border-black hover:bg-gray-50 transition"
                    >
                        <p className="text-gray-500">Click to upload an image</p>
                    </div>

                    {image && (
                        <img 
                        src={image}
                        alt="uploaded"
                        className="w-[60%] rounded-md shadow-md"
                        />
                    )}


                    <input placeholder="Title" required name='Title' minLength={10} maxLength={200} onChange={handleChange} className="bg-white border-1 border-gray-300 rounded-sm w-full py-2 pl-4"/>
                    <input placeholder="Sub Title" required name='Sub_Title' onChange={handleChange} minLength={10} maxLength={400} className="bg-white border-1 border-gray-300 rounded-sm w-full py-2 pl-4"/>
                    <textarea placeholder="Content" name='BlogContent' onChange={handleChange} minLength={10} maxLength={2000} required className="bg-white border-1 border-gray-300 rounded-sm w-full py-2 pl-4"/>

                    <div className='flex gap-[50%]'>
                        <button className="bg-gray-800 border-1 border-gray-300 rounded-sm w-full py-2 text-white hover:bg-red-900">
                            Cancel
                        </button>
                        <button type='submit' className="bg-gray-800 border-1 border-gray-300 rounded-sm w-full py-2 text-white hover:bg-green-900">
                            Publish
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default WriteBlog;

