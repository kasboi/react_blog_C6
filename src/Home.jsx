import Bloglist from "./Bloglist";
import useFetch from "./useFetch";

function Home() {
  const { loading, blogs, error } = useFetch("http://localhost:8000/blogs");

  return (
    <>
      <div className="home">
        {loading && <h2>Loading...</h2>}
        {error && <h2>{error}</h2>}
        {blogs && <Bloglist title={"Blogposts"} blog={blogs} />}
      </div>
    </>
  );
}
export default Home;
