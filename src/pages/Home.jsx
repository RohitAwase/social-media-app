import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPosts } from "../features/posts/postsSlice";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const dispatch = useDispatch();

  const { posts, status, error } = useSelector((state) => state.posts);

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      `${post.title} ${post.body}`.toLowerCase().includes(search.toLowerCase()),
    );
  }, [posts, search]);

  return (
    <main className="home-container">
      <h1 className="home-heading">Social Media For Travellers</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {status === "loading" && (
        <div className="status-message">
          <div className="spinner"></div>
          <p>Loading posts...</p>
        </div>
      )}

      {status === "failed" && (
        <div className="status-message error">
          <p>{error || "Something went wrong."}</p>
          <button onClick={() => dispatch(fetchPosts())}>Try Again</button>
        </div>
      )}

      {status === "succeeded" && (
        <>
          {filteredPosts.length > 0 ? (
            <section className="posts-grid">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </section>
          ) : (
            <div className="status-message">No posts found.</div>
          )}
        </>
      )}
    </main>
  );
}

export default Home;
