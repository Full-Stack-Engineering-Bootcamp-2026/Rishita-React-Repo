import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(prev => prev + 1); 
  };

  const handleResetLikes = () => {
    setLikes(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      
      <button onClick={handleLike} style={{ marginRight: "20px",color:"#f8f6f6", backgroundColor:"#802323" }}>Like
      </button>

      <button onClick={handleResetLikes}style={{ marginRight: "20px",color:"#f8f6f6", backgroundColor:"#802323" }}>Reset 
      </button>

      <p style={{ marginTop: "40px" }}>
        {likes} {likes === 1 ? "Like" : "Likes"}
      </p>

    </div>
  );
}

export default LikeButton;