import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import httpConnectorInstance from "../utils/axios"; 

function Blog(){
    const { id } = useParams(); //get blod id from URL
    const navigate=useNavigate();
    const [blog, setBlog]=useState(null);

    useEffect(()=>{
        httpConnectorInstance.get(`/blogs/${id}`)//backend endpoint
        .then(res => setBlog(res.data))
        .catch(err => console.error(err));
    }, [id]);

     const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await httpConnectorInstance.delete(`/blogs/${id}`);
        navigate("/");
      } catch (err) {
        console.error(err);
        alert("Error deleting blog");
      }
    }
  };

    if (!blog) return <p>Loading...</p>

      return (
    <div className="p-4 border rounded shadow">
      <p className="text-gray-500 mb-4">
        Author {blog.author_name || "Anonymous"} • {new Date(blog.blog_createdAt).toLocaleDateString()}  • CreatedBy:  {blog.createdBy}
      </p>
      <p className="text-lg mb-4">{blog.blog_content}</p>

      <div className="flex gap-4">
        <Link
          to={`/edit/${blog.id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          Edit ✏️
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete 🗑️
        </button>
      </div>
    </div>
  );
}

export default Blog;


// Explanation

// useParams() → grabs id from URL (like /blog/2)

// useEffect() → runs when component loads, fetches that blog

// axios.get() → calls backend endpoint /api/blogs/:id

// If blog not yet loaded → show “Loading…”

// Once loaded → display blog details