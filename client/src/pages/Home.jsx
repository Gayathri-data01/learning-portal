import { Link } from "react-router-dom";

const videos = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn the basics of React.",
    thumbnail: "https://via.placeholder.com/300x180?text=React+Course"
  }
];

function Home() {
  return (
    <div className="container">
      <h1>Learning Videos</h1>

      <div className="video-card">
        <img
          src={videos[0].thumbnail}
          alt={videos[0].title}
          width="300"
        />

        <h2>{videos[0].title}</h2>

        <p>{videos[0].description}</p>

        <Link to="/video/1">
          <button>▶ Watch Video</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;