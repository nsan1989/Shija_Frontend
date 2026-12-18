import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaAngleUp } from "react-icons/fa6";
import styles from "./scroll.module.css";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const frameId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, hash]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <div
          onClick={scrollToTop}
          className={`scroll-wrapper ${styles["scrollWrapperStyles"]}`}
          title="Scroll to Top"
        >
          <div className={`button-wrapper ${styles["scrollButtonStyles"]}`}>
            <FaAngleUp />
          </div>
        </div>
      )}
    </>
  );
}
