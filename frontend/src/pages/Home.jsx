import { useEffect, useState } from "react";
import api from "../services/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  const fetchPosts = async () => {
    const res = await api.get(`/posts/feed?page=${page}`);
    setPosts((prev) => [...prev, ...res.data.data]);
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div key={post._id} className="bg-[#1f2937] p-4 rounded-xl">
          <p className="font-bold">{post.author.username}</p>
          <p>{post.caption}</p>
        </div>
      ))}
      <button
        onClick={() => setPage(page + 1)}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        Load More
      </button>
    </div>
  );
}
