import { useState, useEffect } from "react";
import "./ScrollToTopButton.css";
import { IoIosArrowUp } from "react-icons/io";

function ScrollToTopButton() {
  
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    
      <button className={`scroll-button ${scrolled ? "visible" : ""}`} onClick={scrollToTop}><IoIosArrowUp/></button>
    
  );
}

export default ScrollToTopButton;
