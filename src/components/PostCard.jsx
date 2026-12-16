import { Link } from "react-router-dom";

function PostCard({ post }) {
  const shortTitle =
    post.title.length > 45 ? post.title.slice(0, 45) + "..." : post.title;

  const shortBody =
    post.body.length > 105 ? post.body.slice(0, 105) + "..." : post.body;

  return (
    <article className="post-card">
      <Link to={`/item/${post.id}`} className="card-image-link">
        <img
          src={`https://picsum.photos/500/300?random=${post.id}`}
          alt={post.title}
          className="post-image"
          loading="lazy"
        />
      </Link>

      <div className="post-card-content">
        <h3>{shortTitle}</h3>

        <p>
          {shortBody}
          {post.body.length > 105 && (
            <Link to={`/item/${post.id}`} className="inline-read-more">
              {" "}
              Read more...
            </Link>
          )}
        </p>

        <Link
          to={`/item/${post.id}`}
          className="arrow-button"
          aria-label={`Read post ${post.id}`}
        >
          ›
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
