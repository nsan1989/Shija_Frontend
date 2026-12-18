import { Container } from "react-bootstrap";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import { FaHome } from "react-icons/fa";
import PageHeaderComponent from "../../components/page-header-component/PageHeaderComponent";
import styles from "./privacy&policy.module.css";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Privacy&Policy" },
];

export default function PrivacyAndPolicyPage() {
  TitleComponent("Privacy&Policy");

  return (
    <>
      <section className={styles.pageHeader}>
        <Container className={styles.pageContainer}>
          <div className={styles.breadcrumbWrap}>
            <BreadcrumbComponent items={breadcrumbItems} />
          </div>
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>Privacy & Policy</span>
            <PageHeaderComponent
              title="Dr. Palin Khundongbam"
              subtitle="Stay updated with official announcements, medical camps, hospital events, and media highlights from Shija Hospitals and Research Institute."
              align="start"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
