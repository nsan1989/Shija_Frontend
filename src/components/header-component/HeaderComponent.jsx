import { useState, useEffect, useRef } from "react";
import { Container, Navbar, Nav, Image, Modal } from "react-bootstrap";
import { MegaMenu } from "../../constants/megaMenu";
import styles from "./header.module.css";
import { FaArrowLeft, FaMoon, FaPhone, FaSun } from "react-icons/fa";
import new_icon from "../../assets/icons/new_icon.png"
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import CallbackComponent from "../callback-component/CallbackComponent";
import ExternalLinkComponent from "../external-link-component/ExternalLinkComponent";

const isExternalUrl = (url) => /^https?:\/\//i.test(url || "");

export default function HeaderComponent() {
  const [activeMegaIndex, setActiveMegaIndex] = useState(null);
  const [activeFirstIndex, setActiveFirstIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showCallbackModal, setShowCallbackModal] = useState(false);
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const closeTimer = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", storedTheme);
      return;
    }

    document.documentElement.removeAttribute("data-theme");
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const updateTheme = (event) => {
      const currentPreference = window.localStorage.getItem("theme");
      if (currentPreference !== "light" && currentPreference !== "dark") {
        setTheme(event.matches ? "dark" : "light");
      }
    };
    colorScheme.addEventListener("change", updateTheme);
    return () => colorScheme.removeEventListener("change", updateTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem("theme", nextTheme);
  };

  /* Scroll effect */
  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.5;
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Screen size detection */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <Navbar
      expand="md"
      fixed="top"
      className={`
                ${styles.navbarWrapperStyles}
                ${
                  isHome && !scrolled
                    ? styles.navbarTransparent
                    : styles.navbarScrolled
                }
            `}
    >
      <Container>
        <Navbar.Brand className="d-md-none">SHRI</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className={styles.navItemsWrapperStyles}>
            {MegaMenu.map((item, index) => (
              <div key={index} className={styles.megaMenuWrapper}>
                {/* Top-level menu */}
                {item.type === "logo" ? (
                  <Link to="/" className={`d-none d-md-flex ${styles["logoWrapper"]}`}>
                    <Image
                      src={new_icon}
                      alt="Shija Logo"
                      width={56}
                      className={styles.logoImage}
                    />
                  </Link>
                ) : (
                  <Nav.Link
                    className={styles.navLink}
                    onMouseEnter={() => {
                      if (!isMobile) {
                        clearTimeout(closeTimer.current);
                        setActiveMegaIndex(index);
                      }
                    }}
                    onMouseLeave={() => {
                      if (!isMobile) {
                        closeTimer.current = setTimeout(() => {
                          setActiveMegaIndex(null);
                          setActiveFirstIndex(null);
                        }, 180);
                      }
                    }}
                    onClick={() => {
                      if (isMobile) {
                        setActiveMegaIndex(index);
                        setActiveFirstIndex(null);
                      }
                    }}
                  >
                    {item.name}
                  </Nav.Link>
                )}

                {/* Mega Menu */}
                {item.firstSubMenu && (
                  <div
                    className={`${styles.megaMenuFrame} ${
                      activeMegaIndex === index ? styles.megaActive : ""
                    }`}
                    onMouseEnter={() => {
                      if (!isMobile) {
                        clearTimeout(closeTimer.current);
                      }
                    }}
                    onMouseLeave={() => {
                      if (!isMobile) {
                        closeTimer.current = setTimeout(() => {
                          setActiveMegaIndex(null);
                          setActiveFirstIndex(null);
                        }, 180);
                      }
                    }}
                  >
                    {/* FIRST SUB MENU */}
                    {(isMobile || !isMobile) && (
                      <div className={styles.firstSubMenu}>
                        {isMobile && activeFirstIndex === null && (
                          <div
                            className={styles.backHeader}
                            onClick={() => setActiveMegaIndex(null)}
                          >
                            <FaArrowLeft /> <span>{item.name}</span>
                          </div>
                        )}
                        {item.firstSubMenu.map((firstItem, firstIndex) => (
                          <div
                            key={firstIndex}
                            className={styles.firstSubMenuItem}
                            onClick={() => setActiveFirstIndex(firstIndex)}
                          >
                            {isExternalUrl(firstItem.path) ? (
                              <ExternalLinkComponent
                                href={firstItem.path}
                                className={styles.firstSubMenuExternal}
                              >
                                {firstItem.name}
                              </ExternalLinkComponent>
                            ) : (
                              <Link to={firstItem.path}>{firstItem.name}</Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* SECOND SUB MENU */}
                    {(!isMobile && activeFirstIndex === null
                      ? item.firstSubMenu[0]
                      : item.firstSubMenu[activeFirstIndex]
                    )?.secondSubMenu && (
                      <div className={styles.secondSubMenu}>
                        {isMobile && activeFirstIndex !== null && (
                          <div
                            className={styles.backHeader}
                            onClick={() => setActiveFirstIndex(null)}
                          >
                            <FaArrowLeft />
                            <span>
                              {item.firstSubMenu[activeFirstIndex]?.name}
                            </span>
                          </div>
                        )}
                        {(
                          (!isMobile && activeFirstIndex === null
                            ? item.firstSubMenu[0]
                            : item.firstSubMenu[activeFirstIndex]
                          )?.secondSubMenu || []
                        ).map((secondItem, secondIndex) => (
                          isExternalUrl(secondItem.path) ? (
                            <ExternalLinkComponent
                              key={secondIndex}
                              href={secondItem.path}
                              className={styles.secondSubMenuExternal}
                            >
                              {secondItem.name}
                            </ExternalLinkComponent>
                          ) : (
                            <Nav.Link
                              as={Link}
                              key={secondIndex}
                              to={secondItem.path}
                              className={styles.secondSubMenuItem}
                            >
                              {secondItem.name}
                            </Nav.Link>
                          )
                        ))}
                      </div>
                    )}
                    {(!isMobile || activeFirstIndex === null) && (
                      <div className={styles.quickLinksColumn}>
                        <h3>Quick Links</h3>
                        <a href="tel:18605001066">24/7 Helpline</a>
                        <ExternalLinkComponent href="https://opdschedule.shijahospitals.com/">
                          OPD Schedule
                        </ExternalLinkComponent>
                        <ExternalLinkComponent href="http://mobihistree.shijahospitals.com:8001/PatientPortal/">
                          Book an Appointment
                        </ExternalLinkComponent>
                        <ExternalLinkComponent href="http://mobihistree.shijahospitals.com:9999/shijareport/">
                          Lab Reports
                        </ExternalLinkComponent>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </Nav>
        </Navbar.Collapse>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.callbackButton}
            onClick={() => setShowCallbackModal(true)}
            aria-label="Request a Callback"
            title="Request a Callback"
            aria-haspopup="dialog"
            aria-controls="callback-modal"
          >
            <FaPhone aria-hidden="true" />
            <span>Request a Callback</span>
          </button>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
        </div>
      </Container>
      <Modal
        id="callback-modal"
        show={showCallbackModal}
        onHide={() => setShowCallbackModal(false)}
        centered
        size="lg"
        scrollable
        aria-labelledby="callback-modal-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="callback-modal-title">Request a Callback</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <CallbackComponent />
        </Modal.Body>
      </Modal>
    </Navbar>
  );
}
