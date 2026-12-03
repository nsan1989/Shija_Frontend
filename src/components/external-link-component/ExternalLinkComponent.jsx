import { useState } from "react";
import { Container, Modal } from "react-bootstrap";
import { FaCheck } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import ButtonComponent from "../button-component/ButtonComponent";
import styles from "./external.module.css";

function NoticeCard({ href, onConfirm, onCancel }) {
  return (
    <div className={styles.noticeCard}>
      <div className={styles.cardHeader}>
        <span className={styles.iconBadge}>
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </span>
        <div>
          <h2>Leaving our site</h2>
        </div>
      </div>

      <div className={styles.cardBody}>
        <p className={styles.description}>
          You are about to leave the Shija Hospitals and Research Institute
          website. The link you clicked will take you to an external website.
          Please be aware that we are not responsible for the content, privacy
          policies, or practices of any external sites.
        </p>

        {href && (
          <div className={styles.destinationBox}>
            <span className={styles.destinationLabel}>Destination URL</span>
            <span className={styles.destinationUrl}>{href}</span>
          </div>
        )}

        <p className={styles.promptText}>Would you like to proceed?</p>

        <div className={styles.actions}>
          <div className={styles.confirmBtnWrap}>
            <ButtonComponent
              variant="success"
              label="Yes, Proceed"
              icon={<FaCheck aria-hidden="true" />}
              onClick={onConfirm}
            />
          </div>
          <div className={styles.cancelBtnWrap}>
            <ButtonComponent
              variant="outline-danger"
              label="No, Go Back"
              icon={<RxCross1 aria-hidden="true" />}
              onClick={onCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExternalLinkComponent({
  href = "",
  children,
  onConfirm,
  onCancel,
  className = "",
}) {
  const [showModal, setShowModal] = useState(false);

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    } else if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
    setShowModal(false);
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else if (children) {
      setShowModal(false);
    } else {
      window.history.back();
    }
  };

  if (children) {
    return (
      <>
        <a
          href={href || "#"}
          className={`${styles.triggerLink} ${className}`.trim()}
          onClick={(event) => {
            event.preventDefault();
            setShowModal(true);
          }}
        >
          {children}
        </a>

        <Modal
          show={showModal}
          onHide={handleCancel}
          centered
          dialogClassName={styles.modalDialog}
          aria-label="External link confirmation"
        >
          <NoticeCard
            href={href}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        </Modal>
      </>
    );
  }

  return (
    <section className={styles.pageWrapper} aria-label="External link notice">
      <Container>
        <NoticeCard
          href={href}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      </Container>
    </section>
  );
}
