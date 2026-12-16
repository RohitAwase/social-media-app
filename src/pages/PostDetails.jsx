import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchPosts, fetchUser } from "../features/posts/postsSlice";

import PostCard from "../components/PostCard";

function PostDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("detail");
  const [liked, setLiked] = useState(false);

  const { posts, status, error, users, userStatuses, userErrors } = useSelector(
    (state) => state.posts,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  const post = posts.find((item) => item.id === Number(id));

  useEffect(() => {
    if (
      post &&
      !users[post.userId] &&
      userStatuses[post.userId] !== "loading" &&
      userStatuses[post.userId] !== "succeeded"
    ) {
      dispatch(fetchUser(post.userId));
    }
  }, [post, users, userStatuses, dispatch]);

  const userStatus = post ? userStatuses[post.userId] : "idle";

  const userError = post ? userErrors[post.userId] : null;

  const user = post ? users[post.userId] : null;

  const morePosts = posts.filter((item) => item.id !== Number(id)).slice(0, 6);

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: post.title,
          text: post.body,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Post link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share post:", error);
      }
    }
  };

  if (status === "loading" || status === "idle") {
    return (
      <div className="status-message">
        <div className="spinner"></div>
        Loading post...
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="status-message error">
        <p>{error}</p>
        <button onClick={() => dispatch(fetchPosts())}>Try Again</button>
      </div>
    );
  }

  if (!post) {
    return (
      <main className="detail-page">
        <h2>Post not found!</h2>
        <Link to="/" className="back-link">
          ← Go Back
        </Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <div className="detail-heading">
        <Link to="/" className="back-circle">
          ‹
        </Link>

        <h1>Post Number #{post.id}</h1>
      </div>

      <section className="post-detail-layout">
        <article className="featured-post">
          <img
            src={`https://picsum.photos/600/450?random=${post.id}`}
            alt={post.title}
          />

          <div className="featured-overlay">
            <h2>{post.title}</h2>

            <div className="featured-actions">
              <button onClick={handleShare} aria-label="Share post">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 15V3m0 0L7 8m5-5 5 5M5 13v6h14v-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                onClick={() => setLiked(!liked)}
                className={liked ? "liked" : ""}
                aria-label="Like post"
                aria-pressed={liked}
              >
                {liked ? "♥" : "♡"}
              </button>
            </div>
          </div>
        </article>

        <section className="post-information">
          <div className="detail-tabs">
            <button
              className={activeTab === "detail" ? "tab active" : "tab"}
              onClick={() => setActiveTab("detail")}
            >
              Detail
            </button>

            <button
              className={activeTab === "user" ? "tab active" : "tab"}
              onClick={() => setActiveTab("user")}
            >
              User Info
            </button>
          </div>

          {activeTab === "detail" && (
            <div className="tab-content">
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </div>
          )}

          {activeTab === "user" && (
            <div className="tab-content user-info">
              {user ? (
                <>
                  <h2>{user.name}</h2>
                  <p>
                    <strong>Username:</strong> {user.username}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>Website:</strong> {user.website}
                  </p>
                  <p>
                    <strong>Company:</strong> {user.company.name}
                  </p>
                  <p>
                    <strong>Address:</strong> {user.address.street},{" "}
                    {user.address.city}
                  </p>
                </>
              ) : userStatus === "failed" ? (
                <>
                  <p>{userError || "Unable to load user information."}</p>
                  <button onClick={() => dispatch(fetchUser(post.userId))}>
                    Try Again
                  </button>
                </>
              ) : (
                <p>Loading user information...</p>
              )}
            </div>
          )}
        </section>
      </section>

      <section className="more-posts-section">
        <h2>More Posts</h2>

        <div className="posts-grid">
          {morePosts.map((item) => (
            <PostCard key={item.id} post={item} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default PostDetails;
