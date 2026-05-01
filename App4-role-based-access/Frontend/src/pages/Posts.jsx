import { useEffect, useState } from "react";
import API from "../api";
import RoleGuard from "../components/RoleGuard";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  const handleDelete = async (id) => {
    await API.delete(`/posts/${id}`);
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Posts</h1>

      {/* CREATE */}
      <RoleGuard roles={["editor", "admin"]}>
        <button>Create Post</button>
      </RoleGuard>

      {posts.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>

          {/* EDIT */}
          <RoleGuard roles={["editor", "admin"]}>
            <button>Edit</button>
          </RoleGuard>

          {/* DELETE */}
          <RoleGuard roles={["admin"]}>
            <button onClick={() => handleDelete(p._id)}>
              Delete
            </button>
          </RoleGuard>
        </div>
      ))}
    </div>
  );
};

export default Posts;