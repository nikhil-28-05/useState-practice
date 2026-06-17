import { useState } from "react";

const LikeButton = () => {
  const [liked, setLiked] = useState(false);

  return (
    <div>
      <h2>{liked ? "❤️ Liked" : "🤍 Not Liked"}</h2>
      <button onClick={() => setLiked(!liked)}>
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
};

export default LikeButton;