import { useEffect, useRef, useState } from "react";

function VideoPage() {
  const videoRef = useRef(null);

  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  const saveBookmark = () => {
    const name = prompt("Enter Bookmark Name (Optional)");

    const newBookmark = {
      id: Date.now(),
      name: name || "Bookmark",
      timestamp: videoRef.current.currentTime
    };

    const updated = [...bookmarks, newBookmark];

    setBookmarks(updated);

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(updated)
    );
  };

  const goToBookmark = (time) => {
    videoRef.current.currentTime = time;
    videoRef.current.play();
  };

  return (
    <div className="container">

      <h1>React Basics</h1>

      <video
        ref={videoRef}
        width="800"
        controls
      >
        <source
          src="/videos/react.mp4"
          type="video/mp4"
        />
      </video>

      <br />
      <br />

      <button onClick={saveBookmark}>
        Save Bookmark
      </button>

      <h2>Bookmarks</h2>

      {bookmarks.length === 0 ? (
        <p>No Bookmarks Yet</p>
      ) : (
        bookmarks.map((item) => (
          <div key={item.id}>
            <button
              onClick={() =>
                goToBookmark(item.timestamp)
              }
            >
              {item.name} (
              {Math.floor(item.timestamp / 60)}:
              {String(
                Math.floor(item.timestamp % 60)
              ).padStart(2, "0")}
              )
            </button>
          </div>
        ))
      )}

    </div>
  );
}

export default VideoPage;