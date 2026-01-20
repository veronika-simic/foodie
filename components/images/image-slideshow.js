"use client";
import classes from "./image-slideshow.module.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import burgerImg from "@/assets/burger.jpg";
import curryImg from "@/assets/curry.jpg";
import dumplingsImg from "@/assets/dumplings.jpg";
import macncheeseImg from "@/assets/macncheese.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import schnitzelImg from "@/assets/schnitzel.jpg";
import tomatoSaladImg from "@/assets/tomato-salad.jpg";

const images = [
  {
    id: 0,
    src: burgerImg,
    alt: "A delicious burger",
  },
  {
    id: 1,
    src: curryImg,
    alt: "A delicious spicy curry",
  },
  {
    id: 2,
    src: dumplingsImg,
    alt: "Steamed dumplings",
  },
  {
    id: 3,
    src: macncheeseImg,
    alt: "Mac and cheese with extra cheese",
  },
  {
    id: 4,
    src: pizzaImg,
    alt: "A delicious pizza",
  },
  {
    id: 5,
    src: schnitzelImg,
    alt: "A delicious schnitzel",
  },
  {
    id: 6,
    src: tomatoSaladImg,
    alt: "A healthy salad",
  },
];

export default function ImageSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex < images.length - 1 ? prevIndex + 1 : 0,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={classes.slideshow}>
      {images.map((image) => (
        <Image
          src={image.src}
          alt={image.alt}
          key={image.id}
          className={image.id === currentIndex ? classes.active : ""}
          priority
        />
      ))}
    </div>
  );
}
