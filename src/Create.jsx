import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("mario");

  // For navigating from one route to another
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // To prevent browser tab reload
    const blog = { title, body, author };

    try {
      // const data = JSON.stringify(blog) -> How to convert value to JSON
      await fetch("http://localhost:8000/blogs", {
        method: "POST", // SENDING DATA TO BACKEND
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blog),
      });

      setTitle("");
      setBody("");
      setAuthor("mario");

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="create">
      <h2>Add a New Blog</h2>
      <form onSubmit={handleSubmit}>
        {/* Blog Title */}
        <label htmlFor="title">Blog title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* Blog Body */}
        <label htmlFor="body">Blog body:</label>
        <textarea
          name="body"
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>

        {/* Blog Author */}
        <label htmlFor="author">Blog author:</label>
        <select
          name="author"
          id="author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="mario">Mario</option>
          <option value="yoshi">Yoshi</option>
        </select>

        {/* Submit Button */}
        <button>Add Blog</button>
      </form>
    </div>
  );
}
export default Create;
