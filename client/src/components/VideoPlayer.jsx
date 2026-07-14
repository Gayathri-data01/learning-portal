import { useEffect, useRef, useState } from "react";
import BookmarkList from "./BookmarkList";
import BookmarkForm from "./BookmarkForm";

function VideoPlayer() {
  const videoRef = useRef(null);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const savedBookmarks =
      JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(savedBookmarks);

    // Disable right-click
    const disableRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);

    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
    };
  }, []);

  const saveBookmark = (bookmarkName) => {
  const newBookmark = {
    id: Date.now(),
    name: bookmarkName || "Bookmark",
    timestamp: videoRef.current.currentTime,
  };

  const updatedBookmarks = [...bookmarks, newBookmark];

  setBookmarks(updatedBookmarks);

  localStorage.setItem(
    "bookmarks",
    JSON.stringify(updatedBookmarks)
  );
};

  const goToBookmark = (time) => {
    videoRef.current.currentTime = time;
    videoRef.current.play();
  };

  const deleteBookmark = (id) => {
    const updatedBookmarks = bookmarks.filter(
      (bookmark) => bookmark.id !== id
    );

    setBookmarks(updatedBookmarks);

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(updatedBookmarks)
    );
  };

  return (
    <div className="container">
      <h2>React Learning Video</h2>

      <div className="video-container">
        <div className="watermark">
          Gayatri Balla
        </div>
        <video ref={videoRef} width="800" controls>
  <source
    src="https://www.w3schools.com/html/mov_bbb.mp4"
    type="video/mp4"
  />
  Your browser does not support the video tag.
</video>
      </div>

      <br />

      <BookmarkForm onSave={saveBookmark} />

      <h3>Bookmarks</h3>

      {bookmarks.length === 0 ? (
        <p>No bookmarks available.</p>
      ) : (
        bookmarks.map((bookmark) => (
          <div
            className="bookmark"
            key={bookmark.id}
          >
            <button
              onClick={() =>
                goToBookmark(bookmark.timestamp)
              }
            >
              {bookmark.name} (
              {Math.floor(bookmark.timestamp / 60)}:
              {String(
                Math.floor(bookmark.timestamp % 60)
              ).padStart(2, "0")}
              )
            </button>

            <button
              onClick={() =>
                deleteBookmark(bookmark.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default VideoPlayer;