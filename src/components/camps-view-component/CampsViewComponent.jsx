import { Link } from "react-router-dom";
import styles from "./camps_view.module.css";
import { getCampsData, getCampUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import SkeletonComponent from "../skeleton-component/SkeletonComponent";

export default function CampsViewComponent() {
  const { data, loading, error } = useApiData(getCampsData, {
    initialData: [],
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });
  const camps = Array.isArray(data) ? data : [];

  return (
    <section
      className={styles.campWrapperStyles}
      aria-labelledby="camps-heading"
    >
      <header className={styles.campHeader}>
        <h2 id="camps-heading">Camps</h2>
      </header>

      {loading ? (
        <SkeletonComponent
          variant="rounded"
          count={3}
          height="10rem"
          gap="1rem"
        />
      ) : error ? (
        <p className={styles.statusMessage} role="alert">
          Unable to load camps: {error}
        </p>
      ) : camps.length === 0 ? (
        <p className={styles.statusMessage}>No camps available.</p>
      ) : (
        <div className={styles.campGrid}>
          {camps.map((camp, index) => {
            const imageName =
              camp.camp_img ||
              camp.camp_image ||
              camp.image ||
              camp.thumbnail;
            const imageUrl = imageName ? getCampUrl(imageName) : "";
            const campName = camp.camp_name || "Health camp";
            const campKey = camp.id || `${campName}-${index}`;

            return (
              <article className={styles.campCard} key={campKey}>
                {imageUrl && (
                  <img
                    className={styles.campImage}
                    src={imageUrl}
                    alt={camp.image_alt || campName}
                    loading="lazy"
                  />
                )}
                <div className={styles.campDetails}>
                  <h3 className={styles.campName}>
                    {camp.camp_name ? (
                      <Link
                        className={styles.campLinkStyles}
                        to={camp.camp_name}
                      >
                        {campName}
                      </Link>
                    ) : (
                      campName
                    )}
                  </h3>
                  {camp.start_date && (
                    <p className={styles.campMeta}>
                      <span>Date of camp:</span> {camp.start_date}
                    </p>
                  )}
                  {camp.camp_timing && (
                    <p className={styles.campMeta}>
                      <span>Camp timing:</span> {camp.camp_timing}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
