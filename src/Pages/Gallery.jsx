import React from 'react';

const Gallery = () => {
  const images = [
    { id: 1, src: "/images/classicfade.jpg", alt: "Classic Fade" },
    { id: 2, src: "/images/beardtrim.jpg", alt: "Beard Trim" },
    { id: 3, src: "/images/scissorscut.jpg", alt: "Scissor Cut" },
    { id: 4, src: "/images/buzzcut.jpg", alt: "Buzz Cut" },
    { id: 5, src: "/images/hottowelshave.jpg", alt: "Hot Towel Shave" },
    { id: 6, src: "/images/styling.jpg", alt: "Styling" },
    { id: 7, src: "/images/skincut.jpg", alt: "Skincut" },
    { id: 8, src: "/images/dye.jpg", alt: "Dye" }
  ];

  return (
    <section className="section gallery">
      <div className="container">
        <h2 className="section-title">Our Work</h2>
        <div className="gallery-grid">
          {images.map(img => (
            <div key={img.id} className="gallery-item">
              <img src={img.src} alt={img.alt} />
              <div className="gallery-overlay"><span>{img.alt}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;