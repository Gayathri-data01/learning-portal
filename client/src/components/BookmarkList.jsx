function BookmarkList({ bookmarks, goToBookmark, deleteBookmark }) {
  if (bookmarks.length === 0) {
    return <p>No bookmarks available.</p>;
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div>
      <h2>Saved Bookmarks</h2>

      {bookmarks.map((bookmark) => (
        <div className="bookmark" key={bookmark.id}>
          <button
            onClick={() => goToBookmark(bookmark.timestamp)}
          >
            {bookmark.name} - {formatTime(bookmark.timestamp)}
          </button>

          <button
            onClick={() => deleteBookmark(bookmark.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookmarkList;