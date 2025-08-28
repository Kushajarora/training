import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import httpConnectorInstance from "../utils/axios.js"
function CreateBlog(){
    const [author, setAuthor]= useState("");
    const [content, setContent]= useState("");
    const [category, setCategory]= useState("");
    const navigate=useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            await httpConnectorInstance.post("/blogs",{
                authorName: author, blogContent:content,category
            });
            navigate("/"); //go back to home page
        } catch(err){
            console.error(err);
            alert("Error creating blog");
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 border rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Create New Blog</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                type="text"
                placeholder="Author"
                className="p-2 border rounded"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
                />
                <textarea
                placeholder="Content"
                className="p-2 border rounded h-40"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                />
                <select
                className="p-2 border rounded"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                >
                    
                <option value="">Select Category</option>
                <option value="TECHNOLOGY">Technology</option>
                <option value="LIFESTYLE">Lifestyle</option>
                <option value="TRAVEL">Travel</option>
                <option value="EDUCATION">Education</option>
                </select>
                <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:ng-blue-700">
                    Publish
                </button>
                </form>
                </div>
);
}

export default CreateBlog;
// Explanation

// useState → manage form values (title, summary, content).

// axios.post → sends new blog data to backend (/api/blogs).

// useNavigate → after successful post, redirect to Home page.

// Simple form with inputs and a submit button.