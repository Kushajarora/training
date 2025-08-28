import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import httpConnectorInstance from "../utils/axios.js"

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    httpConnectorInstance.get(`/blogs/${id}`)
      .then(res => {
        setAuthor(res.data.author_name);
        setCategory(res.data.category);
        setContent(res.data.blog_content);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await httpConnectorInstance.put(`/blogs/${id}`, {
           authorName: author, blogContent:content,category
    });
      navigate(`/blog/${id}`);
    } catch (err) {
      console.error(err);
      alert("Error updating blog");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Blog</h1>
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <input
          type="text"
          className="p-2 border rounded"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <textarea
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
                <option value="TRAVELLING">Travel</option>
                <option value="EDUCATION">Education</option>
                </select>

        <button type="submit" className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Update ✅
        </button>
      </form>
    </div>
  );
}

export default EditBlog;
