import { useState } from "react";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import styles from "./media.module.css";
import { FaHome } from "react-icons/fa";
import {
  FaAngleRight,
  FaCalendarDays,
  FaHospital,
  FaImages,
  FaNewspaper,
} from "react-icons/fa6";
import { Container, Row, Col } from "react-bootstrap";
import NewsViewComponent from "../../components/news-view-component/NewsViewComponent";
import EventsViewComponent from "../../components/events-view-component/EventsViewComponent";
import CampsViewComponent from "../../components/camps-view-component/CampsViewComponent";
import PageHeaderComponent from "../../components/page-header-component/PageHeaderComponent";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Media Centre", href: "/media-page" },
];

function MediaGalleryPlaceholder() {
  return (
    <div className={styles.galleryEmpty}>
      <span className={styles.galleryIcon}>
        <FaImages aria-hidden="true" />
      </span>
      <h2>Media Gallery</h2>
      <p>
        Photos and visual highlights from Shija Hospitals events, clinical
        milestones, and community outreach programs will appear here soon.
      </p>
    </div>
  );
}

const MEDIA_TABS = [
  {
    id: "news",
    label: "Shija News",
    subtitle: "Latest stories & press",
    icon: <FaNewspaper aria-hidden="true" />,
    render: () => <NewsViewComponent />,
  },
  {
    id: "events",
    label: "Events",
    subtitle: "Conferences & programs",
    icon: <FaCalendarDays aria-hidden="true" />,
    render: () => <EventsViewComponent />,
  },
  {
    id: "camps",
    label: "Camps",
    subtitle: "Community health drives",
    icon: <FaHospital aria-hidden="true" />,
    render: () => <CampsViewComponent />,
  },
  {
    id: "gallery",
    label: "Media Gallery",
    subtitle: "Photos & highlights",
    icon: <FaImages aria-hidden="true" />,
    render: () => <MediaGalleryPlaceholder />,
  },
];

export default function MediaPage() {
  const [activeTab, setActiveTab] = useState(0);

  TitleComponent("Media Centre");

  const currentTab = MEDIA_TABS[activeTab];

  return (
    <>
      <section className={styles.pageHeader}>
        <Container className={styles.pageContainer}>
          <div className={styles.breadcrumbWrap}>
            <BreadcrumbComponent items={breadcrumbItems} />
          </div>
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>Media Centre</span>
            <PageHeaderComponent
              title="News, Events &amp; Community Outreach"
              subtitle="Stay updated with official announcements, medical camps, hospital events, and media highlights from Shija Hospitals and Research Institute."
            />
          </div>
        </Container>
      </section>

      <section className={styles.contentSection}>
        <Container className={styles.pageContainer}>
          <Row className="g-4 align-items-start">
            <Col xs={12} lg={3}>
              <aside className={styles.sidebarCard} aria-label="Media sections">
                <div className={styles.sidebarHeader}>
                  <h2>Browse Media</h2>
                </div>
                <div
                  className={styles.tabList}
                  id="v-pills-tab"
                  role="tablist"
                  aria-orientation="vertical"
                >
                  {MEDIA_TABS.map((tab, index) => {
                    const isActive = activeTab === index;
                    return (
                      <button
                        key={tab.id}
                        id={`media-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`media-panel-${tab.id}`}
                        onClick={() => setActiveTab(index)}
                        className={`${styles.tabButton} ${
                          isActive ? styles.tabButtonActive : ""
                        }`}
                      >
                        <span className={styles.tabIcon}>{tab.icon}</span>
                        <span className={styles.tabText}>
                          <strong>{tab.label}</strong>
                          <small>{tab.subtitle}</small>
                        </span>
                        <FaAngleRight
                          className={styles.tabChevron}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </aside>
            </Col>

            <Col xs={12} lg={9}>
              <div
                className={styles.contentPanel}
                id={`media-panel-${currentTab.id}`}
                role="tabpanel"
                aria-labelledby={`media-tab-${currentTab.id}`}
              >
                {currentTab.render()}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
