import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import httpConnectorInstance from "../utils/axios.js"

function Home(){
    const [blogs, setBlogs]=useState([]);
    useEffect(() => {
        httpConnectorInstance.get("/blogs").then(res=>setBlogs(res.data)).catch(err=> console.error(err));
    },[]);
    
    return (
    <div>
        <h1 className="text-2xl font-bold mb-4">Latest Blogs</h1>
        {blogs.map(blog => (
            <div key={blog.id} className="p-4 mb-4 border rounded shadow">
            <h2 className="text-xl fond-semibold">Author: {blog.author_name}</h2>
            <p className="text-gray-600">Content: {blog.blog_content}</p>
            <Link to={`/blog/${blog.id}`} className="text-blue-500">Read More </Link>
            </div>
        ))}
    </div>
    );
}

export default Home;


// Explanation

// useState([]) → store blogs from backend

// useEffect() → fetch blogs when page loads

// axios.get() → API call to backend

// map() → loop through blogs to render

// Link → navigate to single blog page