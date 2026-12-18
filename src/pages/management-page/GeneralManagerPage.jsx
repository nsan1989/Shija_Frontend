import { useEffect } from "react";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import { Container } from "react-bootstrap";
import { FaHome } from "react-icons/fa";
import PageHeaderComponent from "../../components/page-header-component/PageHeaderComponent";
import styles from "./management.module.css";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  {
    label: "General Manager",
    href: "/management/santosh-shekhar-general-manager",
  },
];

export default function GeneralManagerPage() {
  TitleComponent("General Manager");

  return (
    <>
      <section className={styles.pageHeader}>
        <Container className={styles.pageContainer}>
          <div className={styles.breadcrumbWrap}>
            <BreadcrumbComponent items={breadcrumbItems} />
          </div>
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>Management</span>
            <PageHeaderComponent
              title="Santosh Shekhar"
              subtitle="Stay updated with official announcements, medical camps, hospital events, and media highlights from Shija Hospitals and Research Institute."
              align="start"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
