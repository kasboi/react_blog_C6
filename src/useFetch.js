import { useState, useEffect } from "react"; // React Hooks

export default function useFetch(url) {
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData(url) {
      // try..catch...finally
      try {
        const res = await fetch(url);
        const data = await res.json();

        setLoading(false);
        setBlogs(data);
      } catch (error) {
        setLoading(false);
        setError(`Error fetching data: ${error.message}`);
      }
    }
    fetchData(url);
  }, [url]);

  // Return the states
  return { loading, blogs, error };
}
