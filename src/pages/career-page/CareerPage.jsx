import styles from "./career.module.css";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import { FaHome } from "react-icons/fa";
import {
  FaArrowRight,
  FaHeartPulse,
  FaPeopleGroup,
  FaRocket,
} from "react-icons/fa6";

const breadcrumbItems = [
  { label: "Home", href: "/", icon: <FaHome /> },
  { label: "Careers" },
];

const institutionalBadges = [
  "Est. 1985",
  "NABH Accredited",
  "SAHS Medical College",
  "Vision 2029",
];

const storyHighlights = [
  {
    title: "Heritage & Campus",
    body: "Established in 1985, Shija Hospitals and Research Institute (SHRI) has evolved from a mono-practice clinic attached to a pharmacy at Paona Bazar, Imphal, into a 350-bedded multi-specialty hospital with 37 specialties and super-specialties in the eco-friendly foothills of Langol.",
  },
  {
    title: "Clinical Scale & Emergency Care",
    body: "SHRI delivers secondary and tertiary healthcare powered by a 1,590-member team—including 162 full-time doctors—alongside an Emergency and Trauma Center backed by 30 clinical departments, 78 critical care beds, and comprehensive diagnostics for immediate treatment of critical cases.",
  },
  {
    title: "Academics, Milestones & Vision 2029",
    body: "Home to Shija Academy of Health Sciences (SAHS), the first home-grown medical college in North Eastern India (150 students annually since 2021–2022), Shija is the first NABH-accredited medical college hospital in NE India and second in Eastern India (13 states). Following NE India's first deceased kidney transplants in August and October 2023, SHRI envisions becoming a leading global healthcare brand by 2029.",
  },
];

const keyFacts = [
  { value: "350", label: "Hospital beds serving our community" },
  { value: "1,590", label: "Team members, including 162 doctors" },
  { value: "37", label: "Specialties and super-specialties" },
  { value: "78", label: "Critical care beds" },
];

const lifeValues = [
  {
    icon: <FaHeartPulse aria-hidden="true" />,
    title: "Make an impact",
    description:
      "Put your skills to work in an organization focused on delivering compassionate care across the North East.",
  },
  {
    icon: <FaPeopleGroup aria-hidden="true" />,
    title: "Grow together",
    description:
      "Collaborate closely with dedicated colleagues across clinical, academic, and support teams.",
  },
  {
    icon: <FaRocket aria-hidden="true" />,
    title: "Keep learning",
    description:
      "Be part of an academic and clinical community shaped by curiosity, research, and continuous progress.",
  },
];

export default function CareerPage() {
  TitleComponent("Careers");
  return (
    <>
      <section className={styles.careerSectionStyle}>
        <Container className={styles.headerContentStyle}>
          <div className={styles.heroBreadcrumb}>
            <BreadcrumbComponent items={breadcrumbItems} />
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Careers at Shija</span>
            <h1>Make a career of making a difference.</h1>
            <p>
              Bring your talent to a team where compassionate care, curiosity,
              and growth come together to make a lasting impact.
            </p>
            <div className={styles.heroActions}>
              <Button
                as={Link}
                to="/careers/openings"
                variant="success"
                size="lg"
                className={styles.primaryAction}
              >
                Explore open positions <FaArrowRight aria-hidden="true" />
              </Button>
              <a className={styles.secondaryAction} href="#our-story">
                Discover Shija
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section id="our-story" className={styles.aboutSectionStyle}>
        <Container>
          <Row className="align-items-start g-4 g-lg-5">
            <Col xs={12} lg={5} className={styles.storyAside}>
              <span className={styles.sectionEyebrow}>Who we are</span>
              <h2 className={styles.sectionTitle}>
                Care that moves us forward.
              </h2>
              <p className={styles.storyLead}>
                Since 1985, Shija Hospitals and Research Institute has grown
                with a belief that better healthcare begins with people.
              </p>
              <ul className={styles.badgeList} aria-label="Institutional highlights">
                {institutionalBadges.map((badge) => (
                  <li key={badge} className={styles.credentialBadge}>
                    {badge}
                  </li>
                ))}
              </ul>
            </Col>
            <Col xs={12} lg={7}>
              <div className={styles.storyStack}>
                {storyHighlights.map((item) => (
                  <article key={item.title} className={styles.storyBlock}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </Col>
          </Row>
          <div className={styles.factGrid}>
            {keyFacts.map((fact) => (
              <article key={fact.label} className={styles.factCard}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.lifeContentStyle}>
        <Container>
          <div className={styles.lifeIntro}>
            <span className={styles.sectionEyebrow}>Life at Shija</span>
            <h2 className={styles.sectionTitle}>
              Meaningful work. Shared purpose.
            </h2>
            <p>
              Every role contributes to a more thoughtful, connected healthcare
              experience for our patients and community.
            </p>
          </div>
          <Row className="g-4">
            {lifeValues.map(({ icon, title, description }) => (
              <Col key={title} xs={12} md={4}>
                <article className={styles.valueCard}>
                  <span className={styles.valueIcon}>{icon}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className={styles.aboutContentStyle}>
        <Container>
          <div className={styles.jobsCallout}>
            <div>
              <span className={styles.calloutEyebrow}>Take the next step</span>
              <h2>Find your place at Shija.</h2>
              <p>
                Explore current opportunities and discover where your experience
                can make a difference.
              </p>
            </div>
            <Button
              as={Link}
              to="/careers/openings"
              variant="light"
              size="lg"
              className={styles.calloutAction}
            >
              View open positions <FaArrowRight aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
