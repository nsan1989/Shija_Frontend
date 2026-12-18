import { useCallback } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaHome } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import TitleComponent from "../../components/title-component/TitleComponent";
import { getCoeDetail, getCoeDetailUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import { htmlToText } from "../../utils/htmlToText";
import styles from "./centres_of_excellence.module.css";
import SkeletonComponent from "../../components/skeleton-component/SkeletonComponent";
import PageHeaderComponent from "../../components/page-header-component/PageHeaderComponent";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Centres of Excellence", href: "/centres_of_excellence" },
  { label: "Details" },
];

export default function CentreOfExcellenceDetailsPage() {
  const { id } = useParams();
  const fetchCoeDetail = useCallback(() => getCoeDetail(id), [id]);

  const {
    data: coeDetailData,
    loading,
    error,
  } = useApiData(fetchCoeDetail, {
    initialData: null,
    validate: (response) =>
      response?.status === "success" &&
      response.msg &&
      typeof response.msg === "object",
  });

  const title = coeDetailData?.name;

  TitleComponent(title);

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

  return (
    <Container className={styles.pageWrapperStyle}>
      <div className={styles.coeBreadcrumb}>
        <BreadcrumbComponent items={breadcrumbItems} />
      </div>
      {coeDetailData ? (
        <div className="coe-detail-content">
          <Row>
            <Col md={12} lg={6}>
              <PageHeaderComponent title={coeDetailData.heading} />
            </Col>
            <Col md={12} lg={6}>
              {coeDetailData.page_image && (
                <img
                  src={getCoeDetailUrl(coeDetailData.page_image)}
                  alt={coeDetailData.name || "Centre of Excellence"}
                  className="img-fluid"
                />
              )}
            </Col>
          </Row>
          {coeDetailData.body && (
            <p>{htmlToText(String(coeDetailData.body))}</p>
          )}
          <Link to="/centres_of_excellence">Back to all Centres</Link>
        </div>
      ) : (
        <p role="alert">Centre of Excellence not found.</p>
      )}
    </Container>
  );
}
