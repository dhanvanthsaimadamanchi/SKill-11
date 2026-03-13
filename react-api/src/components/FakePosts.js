import axios from "axios";
import { useEffect, useState } from "react";

function FakePosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setPosts(res.data));
  }, []);

  return (
    <div>
      <h2>Fake API Products</h2>
      {posts.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}

export default FakePosts;