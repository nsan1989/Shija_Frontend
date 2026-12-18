import { useRef, useState, useEffect } from "react";
import styles from "./discover.module.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { getCoeData, getCoeUrl } from "../../services/apiService";
import ButtonComponent from "../button-component/ButtonComponent";
import CardComponent from "../card-component/CardComponent";
import { useApiData } from "../../hooks/useApiData";
import SkeletonComponent from "../skeleton-component/SkeletonComponent";

export default function DiscoverComponent() {
  const bodyRefs = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToBody = (index) => {
    if (index < 0 || index >= discovers.length) return;
    bodyRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
    setCurrentIndex(index);
  };

  const {
    data: coeData,
    loading,
    error,
  } = useApiData(getCoeData, {
    initialData: [],
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });

  const discovers = coeData.slice(0, 5);

  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (loading) {
    return (
      <div>
        <SkeletonComponent />
      </div>
    );
  }

  return (
    <div className={`discover-wrapper ${styles.discoverWrapperStyles}`}>
      <div className={styles.discoverHeader}>
        <div className={styles.discoverTabs}>
          {discovers.map((item, index) => (
            <div key={`header-${item.id}`}>
              <ButtonComponent
                variant="success"
                size="lg"
                label={item.name}
                onClick={() => scrollToBody(index)}
                style={{
                  backgroundColor:
                    currentIndex === index ? "var(--primary-color)" : "#fff",
                  borderColor: "var(--primary-color)",
                  color:
                    currentIndex === index ? "#fff" : "var(--primary-color)",
                }}
              />
            </div>
          ))}
        </div>
        <div className={styles.discoverControls}>
          <ButtonComponent
            disabled={currentIndex === 0}
            onClick={() => scrollToBody(currentIndex - 1)}
            style={{
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
              width: "3rem",
              height: "3rem",
              borderRadius: "50%",
            }}
            icon={<FaChevronLeft />}
          />
          <ButtonComponent
            disabled={currentIndex >= discovers.length - 1}
            onClick={() => scrollToBody(currentIndex + 1)}
            style={{
              cursor:
                currentIndex >= discovers.length - 1
                  ? "not-allowed"
                  : "pointer",
              width: "3rem",
              height: "3rem",
              borderRadius: "50%",
            }}
            icon={<FaChevronRight />}
          />
        </div>
      </div>

      <div className={styles.discoverBodyStyles}>
        {discovers.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => (bodyRefs.current[index] = el)}
            className={styles.discoverSlide}
          >
            <CardComponent variant="left" image={getCoeUrl(item.thumnail)} text={item.body} />
          </div>
        ))}
      </div>
    </div>
  );
}
