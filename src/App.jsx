import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [imageData, setImageData] = useState(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    date: "",
    time: "",
  });

  // load localStorage
  useEffect(() => {
    const saved = localStorage.getItem("scheduledPosts");
    if (saved) setPosts(JSON.parse(saved));

    const now = new Date();
    const date = now.toISOString().split("T")[0];
    now.setHours(now.getHours() + 1);
    const time = now.toTimeString().slice(0, 5);

    setForm((f) => ({ ...f, date, time }));
  }, []);

  // save localStorage
  useEffect(() => {
    localStorage.setItem("scheduledPosts", JSON.stringify(posts));
  }, [posts]);

  const togglePlatform = (p) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImageData(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.content || selectedPlatforms.length === 0) {
      alert("Fill all fields");
      return;
    }

    const newPost = {
      id: Math.random().toString(36).slice(2),
      title: form.title,
      content: form.content,
      image: imageData,
      platforms: selectedPlatforms,
      scheduledFor: new Date(`${form.date}T${form.time}`).toLocaleString(),
    };

    setPosts([...posts, newPost]);

    setForm({ ...form, title: "", content: "" });
    setSelectedPlatforms([]);
    setImageData(null);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className="page">
      <h1 className="main-title">Social Media Scheduler</h1>
      <p className="tagline">
        Plan and schedule your social media content in one place
      </p>

      <div className="layout">
        {/* LEFT */}
        <div className="card">
          <h2>Create Post</h2>
          <h3>Create New Post</h3>

          <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input
              placeholder="Enter post title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <label>Content</label>
            <textarea
              placeholder="What's on your mind?"
              value={form.content}
              onChange={(e) =>
                setForm({ ...form, content: e.target.value })
              }
            />

            <label>Image (optional)</label>
            <div
              className="image-box"
              style={{
                backgroundImage: imageData ? `url(${imageData})` : "none",
              }}
            >
              {!imageData && "No image selected"}
            </div>

            <label className="upload-btn">
              Upload Image
              <input type="file" hidden onChange={handleImage} />
            </label>

            <label>Platforms</label>
            <div className="platforms">
              {["twitter", "facebook", "instagram", "linkedin"].map(
                (p) => (
                  <div
                    key={p}
                    className={`platform ${
                      selectedPlatforms.includes(p) ? "active" : ""
                    }`}
                    onClick={() => togglePlatform(p)}
                  >
                    {p}
                  </div>
                )
              )}
            </div>

            <label>Schedule Date & Time</label>
            <div className="date-time">
              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />
              <input
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm({ ...form, time: e.target.value })
                }
              />
            </div>

            <button className="primary-btn">Schedule Post</button>
          </form>
        </div>

        {/* RIGHT */}
        <div className="card">
          <h2>Scheduled Posts</h2>

          {posts.length === 0 ? (
            <div className="empty">
              No posts scheduled. Create your first post!
            </div>
          ) : (
            posts.map((p) => (
              <div key={p.id} className="post-card">
                <div className="post-header">
                  <strong>{p.title}</strong>
                  <span>{p.scheduledFor}</span>
                </div>

                <p>{p.content}</p>

                {p.image && (
                  <div
                    className="post-image"
                    style={{ backgroundImage: `url(${p.image})` }}
                  ></div>
                )}

                <div className="platforms">
                  {p.platforms.map((pl) => (
                    <span key={pl} className="platform active">
                      {pl}
                    </span>
                  ))}
                </div>

                <button
                  className="delete"
                  onClick={() => deletePost(p.id)}
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
