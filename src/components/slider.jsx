import React, { useState, useEffect, useRef } from "react";
import "./slider.css";
import n10 from '../assets/n10.jpeg';
import n11 from '../assets/n11.jpeg';
import n12 from '../assets/n12.jpeg';
import n13 from '../assets/n13.jpeg';
import n14 from '../assets/n14.jpeg';
import n15 from '../assets/n15.jpeg';

const Slider = () => {
  const slides = [
  { id: 1, img: n10, text: "Slide 1" },
  { id: 2, img: n11, text: "Slide 2" },
  { id: 3, img: n12, text: "Slide 3" },
  { id: 4, img: n13, text: "Slide 4" },
  { id: 5, img: n14, text: "Slide 5" },
  { id: 6, img: n15, text: "Slide 6" },
];


  const visibleSlides = 5;
  const [currentIndex, setCurrentIndex] = useState(visibleSlides);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const trackRef = useRef(null);

  const extendedSlides = [
    ...slides.slice(-visibleSlides), 
    ...slides,
    ...slides.slice(0, visibleSlides), 
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  
  useEffect(() => {
    if (currentIndex === extendedSlides.length - visibleSlides) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(visibleSlides);
      }, 500);
    } else if (currentIndex === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(slides.length);
      }, 500);
    } else {
      setIsTransitioning(true);
    }
  }, [currentIndex, slides.length, extendedSlides.length, visibleSlides]);

  return (
    <div className="multi-slider">
      <button className="prev" onClick={prevSlide}>
        ❮
      </button>
      <div className="slider-window">
        <div
          ref={trackRef}
          className="slider-track"
          style={{
            transform: `translateX(-${
              (currentIndex * 40) / visibleSlides
            }%)`,
            width: `${(extendedSlides.length * 40) / visibleSlides}%`,
            transition: isTransitioning ? "transform 0.5s ease" : "none",
          }}
        >
          {extendedSlides.map((slide, i) => (
            <div className="slide" key={i}>
              <img src={slide.img} alt={slide.text} />
              <p>{slide.text}</p>
            </div>
          ))}
        </div>
      </div>
      <button className="next" onClick={nextSlide}>
        ❯
      </button>
    </div>
  );
};

export default Slider;
