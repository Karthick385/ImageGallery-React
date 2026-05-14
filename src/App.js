import React from "react";
import ImageCard from "./components/card";
import images from "./Data";


function App() {
  return (
    <>
      <div className="gallery">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </>
  );
}

export default App;