import React from "react";
import ImageCard from "./ImageCard";
import "./App.css";

function App() {
  const images = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fit=crop&w=200&h=200",
    title: "Beautiful Landscape",
    description: "A scenic view of mountains during sunset"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=200&h=200",
    title: "City Life",
    description: "Busy streets of a modern city"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fit=crop&w=200&h=200",
    title: "Beach Paradise",
    description: "Relaxing beach with crystal clear water"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?fit=crop&w=200&h=200",
    title: "Forest Trail",
    description: "Peaceful trail through a green forest"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?fit=crop&w=200&h=200",
    title: "Desert Sunset",
    description: "Sunset in the desert with golden sands"
  }
];
  return (
    <div className="gallery">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          url={image.url}
          title={image.title}
          description={image.description}
        />
      ))}
    </div>
  );
}

export default App;