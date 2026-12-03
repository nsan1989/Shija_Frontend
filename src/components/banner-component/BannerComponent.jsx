import { useState, useRef } from "react";
import { Container, Image } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import styles from "./banner.module.css";
import { getBannerData, getBannerUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import SkeletonComponent from "../skeleton-component/SkeletonComponent";

export default function BannerComponent() {
  const { data: banner, loading, error } = useApiData(getBannerData, {
    initialData: null,
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef(null);

  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (loading) {
    return (
      <div className={`banner-wrapper ${styles["banner-section-styles"]}`}>
        <SkeletonComponent
          variant="rect"
          height="100vh"
          className={styles.bannerSkeleton}
        />
      </div>
    );
  }

  // Transform API data to match our format
  const transformBannerData = (bannerData) => {
    if (!Array.isArray(bannerData)) {
      return [];
    }

    return bannerData.map((item) => ({
      desktop: getBannerUrl(item.desktop_img),
      mobile: item.mobile_img ? getBannerUrl(item.mobile_img) : getBannerUrl(item.desktop_img),
      video: null,
    }));
  };

  const banners = transformBannerData(banner);

  if (banners.length === 0) {
    return null;
  }

  return (
    <div className={`banner-wrapper ${styles[`banner-section-styles`]}`}>
      {/* desktop swiper */}
      <Container fluid className="p-0 h-100 d-none d-md-flex">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={false}
          navigation={false}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop={true}
          speed={1200}
          className={styles.bannerSwipper}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {banners.map((banner, index) => (
            <SwiperSlide key={index}>
              <div className={styles.slideContainer}>
                {/* Video Background */}
                {banner.video && (
                  <video
                    ref={videoRef}
                    className={`${styles.videoBackground} ${activeIndex === index ? styles.videoActive : ""}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={banner.video} type="video/mp4" />
                  </video>
                )}

                {/* Image Background */}
                <Image
                  className={`${styles["banner-image-styles"]} ${activeIndex === index && !banner.video ? styles.kenBurns : ""}`}
                  src={banner.desktop}
                  alt={`Banner ${index + 1}`}
                />

                {/* Gradient Overlay */}
                <div className={styles.gradientOverlay} />
              </div>
            </SwiperSlide>
          ))}

          {/* Custom Navigation */}
          <div className={styles.customNav}>
            <div className={styles.navDots}>
              {banners.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.navDot} ${activeIndex === index ? styles.navDotActive : ""}`}
                  onClick={() => {
                    const swiper = document.querySelector(
                      ".bannerSwipper .swiper",
                    ).swiper;
                    if (swiper) swiper.slideTo(index);
                  }}
                />
              ))}
            </div>
          </div>
        </Swiper>
      </Container>

      {/* mobile swiper */}
      <Container fluid className="p-0 h-100 d-md-none">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={false}
          effect="slide"
          loop={true}
          speed={1000}
          className={styles.bannerSwipper}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {banners.map((banner, index) => (
            <SwiperSlide key={index}>
              <div className={styles.slideContainer}>
                {/* Video Background for Mobile */}
                {banner.video && (
                  <video
                    className={`${styles.videoBackground} ${activeIndex === index ? styles.videoActive : ""}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={banner.video} type="video/mp4" />
                  </video>
                )}

                <Image
                  className={styles["banner-image-styles"]}
                  src={banner.mobile}
                  alt={`Banner ${index + 1}`}
                  fill="true"
                  style={{ objectFit: "cover" }}
                />
                {/* Gradient Overlay */}
                <div className={styles.gradientOverlay} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
}
