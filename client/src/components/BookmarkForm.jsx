import { useState } from "react";

function BookmarkForm({ onSave }) {
  const [bookmarkName, setBookmarkName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(bookmarkName);

    setBookmarkName("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Bookmark Name (Optional)"
        value={bookmarkName}
        onChange={(e) => setBookmarkName(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      <button type="submit">
        Save Bookmark
      </button>
    </form>
  );
}

export default BookmarkForm;