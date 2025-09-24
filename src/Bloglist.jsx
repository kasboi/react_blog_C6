import { Link } from "react-router-dom";

function Bloglist({ title, blog }) {
  return (
    <>
      <h2>{title}</h2>
      {blog.map((blogpost) => (
        <div
          className="blog-preview"
          key={blogpost.id}
          style={{
            background: "#f8f0fc",
            border: "3px solid #862e9c",
            padding: "10px",
          }}
        >
          <Link to={`/blogs/${blogpost.id}`}>
            <h2>{blogpost.title}</h2>
            <p>Written by {blogpost.author}</p>
          </Link>
        </div>
      ))}
    </>
  );
}
export default Bloglist;
