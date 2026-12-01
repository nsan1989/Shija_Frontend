import { useEffect } from "react";
import TitleComponent from "../../components/title-component/TitleComponent";
import BreadcrumbComponent from "../../components/breadcrumb-component/BreadcrumbComponent";
import { Container } from "react-bootstrap";
import { FaHome } from "react-icons/fa";

import styles from "./directors.module.css";

const breadcrumbItems = [
  { href: "/", icon: <FaHome /> },
  { label: "Medical Director", href: "/management/dr-jugindra-sorokhaibam-director-medical-services" },
];

export default function MedicalDirectorPage() {
  TitleComponent("Medical Director");

  return (
    <Container className={styles.pageWrapperStyle}>
      <div className="director-header">
        <div className="mb-3">
          {/* breadcrumb section */}
          <BreadcrumbComponent items={breadcrumbItems} />
        </div>
      </div>
    </Container>
  );
}
