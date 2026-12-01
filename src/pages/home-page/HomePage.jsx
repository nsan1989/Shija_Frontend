import { useState, useEffect } from "react";
import { Container, Image, Card, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import TitleComponent from "../../components/title-component/TitleComponent";
import SearchComponent from "../../components/search-component/SearchComponent";
import FloatNavComponent from "../../components/float-nav-component/FloatNavComponent";
import BannerComponent from "../../components/banner-component/BannerComponent";
import DiscoverComponent from "../../components/discover-component/DiscoverComponent";
import TestimonialComponent from "../../components/testimonial-component/TestimonialComponent";
import SideNavComponent from "../../components/side-nav-component/SideNavComponent";
import CallbackFunction from "../../components/callback-component/CallbackComponent";
import FaqComponent from "../../components/faq-component/FaqComponent";
import styles from "./home.module.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaBed, FaBuildingShield, FaUserDoctor } from "react-icons/fa6";
import ButtonComponent from "../../components/button-component/ButtonComponent";
import CardComponent from "../../components/card-component/CardComponent";
import {
  getEventsData,
  getEventsUrl,
  getServiceData,
  getServiceUrl,
} from "../../services/apiService";
import SectionHeaderComponent from "../../components/section-header-component/SectionHeaderComponent";
import image from "../../assets/images/image.png";

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const DISEASE_INDEX_URL = "../Diseases-Repository/index/diseases-index.json";
const aboutCards = [
  { title: "Total Caregivers", icon: <FaUserDoctor aria-hidden="true" /> },
  { title: "Hospital Beds", icon: <FaBed aria-hidden="true" /> },
  { title: "Empanelled Orgs", icon: <FaBuildingShield aria-hidden="true" /> },
];

export default function HomePage() {
  TitleComponent("Home");
  const [serviceData, setServiceData] = useState([]);
  const [newEventsData, setNewEventsData] = useState([]);
  const [error, setError] = useState(null);
  const [indexData, setIndexData] = useState({});
  const [selectedLetter, setSelectedLetter] = useState("A");

  useEffect(() => {
    const fetchIndex = async () => {
      try {
        const res = await fetch(DISEASE_INDEX_URL);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const text = await res.text();
        const data = text ? JSON.parse(text) : {};
        setIndexData(data);
      } catch (err) {
        console.error(err.message);
        setIndexData({});
      }
    };
    fetchIndex();
  }, []);

  const diseases = indexData[selectedLetter] || [];
  const visibleServices = serviceData
    .filter(
      (item) => item?.title || item?.sub_title || item?.icon || item?.image,
    )
    .slice(0, 3);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getServiceData();
        if (data?.status === "success" && Array.isArray(data.msg)) {
          setServiceData(data.msg);
        }
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let active = true;

    const fetchEvents = async () => {
      try {
        const response = await getEventsData();
        const events = Array.isArray(response)
          ? response
          : Array.isArray(response?.msg)
            ? response.msg
            : Array.isArray(response?.events_view_data)
              ? response.events_view_data
              : [];

        if (active) setNewEventsData(events);
      } catch (fetchError) {
        if (active) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Unable to load events.",
          );
        }
      }
    };

    fetchEvents();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="home-wrapper">
      <SideNavComponent />
      {/* banner section */}
      <section className="banner-section">
        <div className={styles.searchComponentStyle}>
          <SearchComponent placeholder="Search for Doctors and Specialities..." />
        </div>
        <FloatNavComponent />
        <BannerComponent />
      </section>
      {/* end of banner section */}
      {/* discover section */}
      <section
        className={`discover-section ${styles["discoverSectionStyles"]}`}
      >
        <Container>
          <div className={`section-title ${styles["discoverTitleStyle"]}`}>
            <SectionHeaderComponent
              title="Discover Our Centres of Clinical Excellence"
              subtitle={
                "Experience world-class healthcare at Apollo's specialized hubs of medical innovation. Our state-of-the-art centres deliver unparalleled expertise in key specialties and super specialties. Each centre stands as a beacon of cutting-edge care, setting new benchmarks in clinical outcomes globally."
              }
            />
          </div>
          <div className="mb-5">
            <DiscoverComponent />
          </div>
          <div className="section-button d-flex justify-content-center">
            <ButtonComponent
              variant=""
              size="lg"
              link="/centres_of_excellence"
              label="All Specialities"
              icon={<FaArrowRightLong />}
              style={{
                height: "3.5rem",
                display: "flex",
                alignItems: "center",
                borderRadius: "999px",
                backgroundColor: "var(--color-warning)",
                color: "var(--color-tertiary)",
                fontSize: "var(--font-body)",
              }}
            />
          </div>
        </Container>
      </section>
      {/* end of discover section */}
      {/* Diseases and Conditions Search */}
      <section
        className={`diseases-and-conditions-section ${styles["diseasesConditionsStyles"]}`}
      >
        <Container className={styles.diseaseContainer}>
          <Row className={styles.diseaseRow}>
            <Col
              xs={12}
              sm={12}
              md={7}
              lg={7}
              xl={7}
              className={styles.diseaseAlphabetColumn}
            >
              <div
                className={`section-title mb-3 ${styles["diseaseTitleStyle"]}`}
              >
                <SectionHeaderComponent
                  title="Find Diseases & Conditions By Alphabet"
                  titleStyle={{
                    color: "#fff",
                  }}
                />
                <div className={`alphabet-warpper rounded-4 ${styles["grid"]}`}>
                  {alphabets.map((letter) => (
                    <button
                      key={letter}
                      className={`circle ${styles["circle"]} ${letter === selectedLetter ? "active" : ""}`}
                      onClick={() => setSelectedLetter(letter)}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              </div>
            </Col>
            <Col
              xs={12}
              sm={12}
              md={5}
              lg={5}
              xl={5}
              className={styles.diseaseResultsColumn}
            >
              <div className={styles.columnTitle}>
                <h3>List of related diseases</h3>
              </div>
              {diseases.length > 0 ? (
                <>
                  <ul className={`disease-list ${styles["diseaseListStyles"]}`}>
                    {diseases.slice(0, 8).map((item) => (
                      <li key={item.slug}>
                        <Link
                          className={`disease-link ${styles["diseaseLinkStyles"]}`}
                          to={`/disease-details/${item.slug}`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="all-diseases-link mt-3">
                    <Link
                      to="/diseases-and-conditions"
                      onClick={() => window.scrollTo(0, 0)}
                      style={{
                        textDecoration: "none",
                        color: "#ffc107",
                      }}
                    >
                      All Diseases
                    </Link>
                  </div>
                </>
              ) : (
                <p>No diseases available for this letter.</p>
              )}
            </Col>
          </Row>
        </Container>
      </section>
      {/* end ofDiseases and Conditions Search */}
      {/* services section */}
      <section className={`services-section ${styles.serviceSectionStyles}`}>
        <Container>
          <div className={styles.serviceHeader}>
            <SectionHeaderComponent
              title="Our Services"
              subtitle="Explore essential healthcare services designed to support your care journey at every stage."
              style={{
                display: "block",
              }}
            />
          </div>
          <div className={styles.serviceGrid}>
            {visibleServices.map((item, index) => (
              <article
                key={item.id || item.title || index}
                className={styles.serviceCard}
              >
                <div className={styles.serviceImageWrap}>
                  <img
                    src={
                      item.icon || (item.image ? getServiceUrl(item.image) : "")
                    }
                    alt={item.title || "Service"}
                    loading="lazy"
                  />
                </div>

                <div className={styles.serviceBody}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.sub_title}</p>
                  </div>

                  <div className={styles.serviceFooter}>
                    <button type="button" className={styles.serviceAction}>
                      <span>Know More</span>
                      <span aria-hidden="true" className={styles.serviceArrow}>
                        ↗
                      </span>
                    </button>
                    <span className={styles.serviceIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      {/* end of Services section */}
      {/* new section */}
      <section className={`new-section ${styles["newSectionStyles"]}`}>
        <Container>
          <div className={`section-title ${styles["newTitleStyles"]}`}>
            <SectionHeaderComponent title="What's New At Shija" />
            <a className={styles.exploreMoreButton} href="/media-page">
              Explore More <FaArrowRightLong />
            </a>
          </div>
          <div className="section-content">
            <Row className={styles.eventsRow}>
              {newEventsData.map((items, index) => (
                <Col
                  xs={12}
                  sm={6}
                  lg={4}
                  key={items.id || items.path || `${items.event_name}-${index}`}
                >
                  <Card className={`event-card ${styles["eventsCardStyles"]}`}>
                    <Image
                      src={getEventsUrl(items.image)}
                      alt={items.event_name}
                      loading="lazy"
                    />
                    <div
                      className={`event-content ${styles["eventContentStyles"]}`}
                    >
                      <h4>{items.event_name}</h4>
                      <div className="bottom-content d-flex justify-content-between">
                        <p>{items.start_date}</p>
                        <a
                          href={items.path}
                          aria-label={`Read more about ${items.event_name}`}
                        >
                          <FaArrowRightLong />
                        </a>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>
      {/* end of new section */}
      {/* about section */}
      <section className={`about-section ${styles["aboutSectionStyles"]}`}>
        <Container>
          <Row className={styles.aboutLayout}>
            <Col xs={12} lg={7} className={styles.aboutCopyColumn}>
              <div className={`about-title ${styles.aboutTitleStyles}`}>
                <SectionHeaderComponent title="About Us" />
              </div>
              <div className={`about-text ${styles.aboutTextStyles}`}>
                <p>
                  Established in 1985,{" "}
                  <strong>Shija Hospitals and Research Institute (SHRI)</strong>{" "}
                  has evolved into a 350-bed multi-specialty hospital in Imphal,
                  offering advanced secondary and tertiary healthcare with
                  modern facilities and a large professional team. It also
                  established the{" "}
                  <strong>Shija Academy of Health Sciences (SAHS)</strong>,
                  Northeast India’s first homegrown medical college, and
                  achieved milestones like the region’s first deceased kidney
                  transplants. With strong government empanelments, medical
                  education programs, and international initiatives, SHRI plays
                  a key role in regional healthcare and aims to become a global
                  healthcare leader while promoting Manipur as a medical tourism
                  destination.
                </p>
              </div>
            </Col>
            <Col xs={12} lg={5} className={styles.aboutCardsColumn}>
              {aboutCards.map((item) => (
                <CardComponent
                  key={item.title}
                  title={item.title}
                  icon={item.icon}
                  className={styles.aboutCard}
                />
              ))}
            </Col>
          </Row>
        </Container>
      </section>
      {/* end of about section */}
      {/* testimonial section */}
      <section
        className={`testimonial-section ${styles["testimonialSectionStyles"]}`}
      >
        <Container>
          <div className={`section-title ${styles["testimonialTitleStyles"]}`}>
            <SectionHeaderComponent title="Patient Stories" />
          </div>
          <div className="section-content">
            <TestimonialComponent />
          </div>
        </Container>
      </section>
      {/* end of testimonial section */}
      {/* callback section */}
      <section
        className={`callback-section ${styles["callbackSectionStyles"]}`}
      >
        <Container>
          <div className={`section-title ${styles["callbackTitleStyles"]}`}>
            <SectionHeaderComponent
              title="Frequently Asked Questions - Shija Hospitals"
              subtitle="Explore detailed answers to commonly asked questions about
              healthcare services, specialist consultations, treatment
              processes, and patient care at Apollo Hospitals, one of India’s
              leading multispeciality hospital networks."
            />
          </div>
          <div className="section-content mb-5">
            <FaqComponent />
          </div>
          <div className={styles.formWrapperStyles}>
            <Row className={styles.callbackFormRow}>
              <Col md={12} lg={8} className={styles.callbackFormColumn}>
                <SectionHeaderComponent
                  style={styles.formHeaderStyles}
                  title="Request a Callback"
                  subtitle="Could not find what you are looking for?"
                />
                <CallbackFunction />
              </Col>
              <Col md={12} lg={4} className={styles.callbackImageColumn}>
                <Image
                  src={image}
                  alt="callback image"
                  className={styles.callbackImage}
                  fluid
                />
              </Col>
            </Row>
          </div>
        </Container>
      </section>
      {/* end of callback section */}
    </div>
  );
}
