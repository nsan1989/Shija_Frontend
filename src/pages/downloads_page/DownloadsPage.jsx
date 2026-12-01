import { Container } from "react-bootstrap";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import { FaHome } from "react-icons/fa";
import styles from "./downloads.module.css";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Downloads", href: "/downloads" },
];

export default function DownloadsPage() {
  TitleComponent("Downloads");

  return (
    <Container className={styles.pageWrapperStyle}>
      <div className="overview-header">
        <div className="mb-3">
          {/* breadcrumb section */}
          <BreadcrumbComponent items={breadcrumbItems} />
        </div>
      </div>
    </Container>
  );
}
