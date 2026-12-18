import { useState } from "react";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import SearchComponent from "../../components/search-component/SearchComponent";
import { FaHome } from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./centres_of_excellence.module.css";
import SectionHeaderComponent from "../../components/section-header-component/SectionHeaderComponent";
import CardComponent from "../../components/card-component/CardComponent";
import { getCoeData, getCoeUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import { htmlToText } from "../../utils/htmlToText";
import SkeletonComponent from "../../components/skeleton-component/SkeletonComponent";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Centres of Excellence", href: "/centres_of_excellence" },
];

export default function CentresOfExcellencePage() {
  TitleComponent("Centres of Excellence");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: coeData,
    loading,
    error,
  } = useApiData(getCoeData, {
    initialData: [],
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });

  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (loading) {
    return (
      <div className={`banner-wrapper ${styles["banner-section-styles"]}`}>
        <SkeletonComponent
          variant="rect"
          height="100vh"
          className={styles.coeSkeleton}
        />
      </div>
    );
  }

  const filteredCentres = coeData.filter((item) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    const searchableText = [item.name, item.heading]
      .filter(Boolean)
      .map((value) => htmlToText(String(value)).toLowerCase())
      .join(" ");

    return searchableText.includes(query);
  });

  return (
    <Container className={styles.pageWrapperStyle}>
      <div className="centres-of-excellence-header">
        <div className="mb-3">
          <BreadcrumbComponent items={breadcrumbItems} />
        </div>
        <div className={`header-wrapper mb-3 ${styles["headerWrapperStyle"]}`}>
          <SectionHeaderComponent
            title="Centres of Excellence"
            subtitle="Our Centres of Excellence bring together multidisciplinary teams to
            deliver precise diagnosis, advanced treatments, and superior
            outcomes across a wide spectrum of medical specialties."
          />
        </div>
        <div>
          <Row className="d-flex align-items-center">
            <Col lg={8}>
              <SearchComponent
                placeholder="Search for Centres of Excellence"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </Col>
          </Row>
        </div>
      </div>
      <div className="centresof-excellence-content my-4">
        <div className={`coe-content-heading ${styles["contentHeadingStyle"]}`}>
          <h5>Explore Our Centres of Excellence</h5>
        </div>
        <div className={`coe-content ${styles["coeGrid"]}`}>
          {filteredCentres.map((item, index) => (
            <CardComponent
              key={index}
              className={styles.coeCard}
              image={getCoeUrl(item.thumnail)}
              showImagePlaceholder
              title={item.name}
              text={item.body}
              link={`/centres_of_excellence/${item.id}`}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
