import { useNavigate, useParams } from "react-router-dom";
import useFetch from "./useFetch";

function BlogDetails() {
  // React router custom hooks - useParams()
  const { id } = useParams();
  const navigate = useNavigate();

  const { loading, blogs, error } = useFetch(
    `http://localhost:8000/blogs/${id}`,
  );

  const handleDelete = async () => {
    await fetch(`http://localhost:8000/blogs/${id}`, {
      method: "DELETE",
    });

    navigate("/");
  };

  return (
    <div className="blog-details">
      {loading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      {blogs && (
        <article>
          <h2>{blogs.title}</h2>
          <p>Written by {blogs.author}</p>
          <div>{blogs.body}</div>
          <button onClick={handleDelete}>delete</button>
        </article>
      )}
    </div>
  );
}
export default BlogDetails;
