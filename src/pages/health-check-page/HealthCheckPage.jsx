import { useEffect, useMemo, useState } from "react";
import { Alert, Button, Col, Container, Row, Spinner } from "react-bootstrap";
import {
  FaArrowDownWideShort,
  FaArrowUpRightFromSquare,
  FaArrowUpShortWide,
  FaChevronDown,
  FaChevronUp,
  FaFileLines,
  FaMagnifyingGlass,
  FaPhone,
  FaSliders,
  FaXmark,
} from "react-icons/fa6";
import TitleComponent from "../../components/title-component/TitleComponent";
import styles from "./health-check.module.css";
import {
  getHealthPackageListData,
  getHealthPackageListUrl,
} from "../../services/apiService";
import PageHeaderComponent from "../../components/page-header-component/PageHeaderComponent";

const BOOKING_PORTAL_URL =
  "http://103.72.216.194:8001/PatientPortal/TentativeAppointment/TentativeAppointment";
// TODO: Populate once the Health Checkup booking phone number is provided.
const BOOKING_PHONE = "";

const PRICE_RANGES = [
  { id: "under-2500", label: "Under ₹2,500", min: 0, max: 2499.99 },
  { id: "2500-5000", label: "₹2,500 – ₹5,000", min: 2500, max: 5000 },
  { id: "5001-10000", label: "₹5,001 – ₹10,000", min: 5001, max: 10000 },
  { id: "above-10000", label: "Above ₹10,000", min: 10000.01, max: Infinity },
];

const SORT_LABELS = {
  default: "Sort by Price",
  asc: "Price: Low to High",
  desc: "Price: High to Low",
};

function parsePrice(rawPrice) {
  if (typeof rawPrice === "number" && Number.isFinite(rawPrice)) {
    return rawPrice;
  }
  if (typeof rawPrice !== "string") {
    return null;
  }
  const numeric = Number(rawPrice.replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) && rawPrice.trim() !== "" ? numeric : null;
}

function formatPrice(rawPrice) {
  const parsed = parsePrice(rawPrice);
  if (parsed !== null) {
    return `₹${parsed.toLocaleString("en-IN")}/-`;
  }
  if (typeof rawPrice === "string" && rawPrice.trim()) {
    return rawPrice.trim();
  }
  return "Price on request";
}

function getPackageCategory(item) {
  const value =
    item?.category || item?.package_category || item?.category_name || "";
  return typeof value === "string" ? value.trim() : "";
}

function toggleSelection(list, value) {
  return list.includes(value)
    ? list.filter((entry) => entry !== value)
    : [...list, value];
}

export default function HealthCheckPage() {
  TitleComponent("Health Check Packages");

  const [packageList, setPackageList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [sortOrder, setSortOrder] = useState("default");
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    search: true,
  });
  const [phoneNoticeId, setPhoneNoticeId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchHealthPackageList = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getHealthPackageListData();
        const packages = Array.isArray(data)
          ? data
          : Array.isArray(data?.msg)
            ? data.msg
            : null;

        if (!packages) {
          throw new Error("Unexpected health package response.");
        }

        if (!cancelled) {
          setPackageList(packages);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load health packages.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchHealthPackageList();
    return () => {
      cancelled = true;
    };
  }, []);

  const availableCategories = useMemo(() => {
    const categories = new Set();
    packageList.forEach((item) => {
      const category = getPackageCategory(item);
      if (category) {
        categories.add(category);
      }
    });
    return Array.from(categories).sort((a, b) => a.localeCompare(b));
  }, [packageList]);

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = packageList.filter((item) => {
      const name = (item.package_name || "").toLowerCase();
      const description = (item.package_description || "").toLowerCase();
      const category = getPackageCategory(item);

      if (query && !name.includes(query) && !description.includes(query)) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(category)
      ) {
        return false;
      }

      if (selectedPriceRanges.length > 0) {
        const price = parsePrice(item.package_price);
        if (price === null) {
          return false;
        }
        const inRange = selectedPriceRanges.some((rangeId) => {
          const range = PRICE_RANGES.find((entry) => entry.id === rangeId);
          return range ? price >= range.min && price <= range.max : false;
        });
        if (!inRange) {
          return false;
        }
      }

      return true;
    });

    if (sortOrder === "default") {
      return matched;
    }

    return [...matched].sort((a, b) => {
      const priceA = parsePrice(a.package_price);
      const priceB = parsePrice(b.package_price);
      if (priceA === null && priceB === null) return 0;
      if (priceA === null) return 1;
      if (priceB === null) return -1;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }, [
    packageList,
    searchQuery,
    selectedCategories,
    selectedPriceRanges,
    sortOrder,
  ]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (searchQuery.trim()) {
      chips.push({
        key: `search-${searchQuery}`,
        label: `Search: ${searchQuery.trim()}`,
        onRemove: () => setSearchQuery(""),
      });
    }
    selectedCategories.forEach((category) => {
      chips.push({
        key: `cat-${category}`,
        label: category,
        onRemove: () =>
          setSelectedCategories((prev) => prev.filter((item) => item !== category)),
      });
    });
    selectedPriceRanges.forEach((rangeId) => {
      const range = PRICE_RANGES.find((entry) => entry.id === rangeId);
      if (range) {
        chips.push({
          key: `price-${rangeId}`,
          label: range.label,
          onRemove: () =>
            setSelectedPriceRanges((prev) =>
              prev.filter((item) => item !== rangeId),
            ),
        });
      }
    });
    return chips;
  }, [searchQuery, selectedCategories, selectedPriceRanges]);

  const hasActiveFilters = activeChips.length > 0 || sortOrder !== "default";

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    setSortOrder("default");
  };

  const cycleSortOrder = () => {
    setSortOrder((prev) =>
      prev === "default" ? "asc" : prev === "asc" ? "desc" : "default",
    );
  };

  const toggleSection = (sectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  return (
    <section className={styles.pageSection}>
      <Container className={styles.pageContainer}>
        <Row className="g-4 align-items-start">
          <Col xs={12} lg={3}>
            <aside className={styles.filterSidebar} aria-label="Filter health packages">
              <div className={styles.filterHeader}>
                <span className={styles.filterTitle}>
                  <FaSliders aria-hidden="true" />
                  Filter By
                </span>
                <button
                  type="button"
                  className={styles.clearAllBtn}
                  onClick={clearAllFilters}
                  disabled={!hasActiveFilters}
                >
                  Clear All
                </button>
              </div>

              {availableCategories.length > 0 && (
                <div className={styles.filterGroup}>
                  <button
                    type="button"
                    className={styles.filterGroupToggle}
                    onClick={() => toggleSection("category")}
                    aria-expanded={openSections.category}
                  >
                    <span>Category</span>
                    {openSections.category ? (
                      <FaChevronUp aria-hidden="true" />
                    ) : (
                      <FaChevronDown aria-hidden="true" />
                    )}
                  </button>
                  {openSections.category && (
                    <div className={styles.filterOptionsScroll}>
                      {availableCategories.map((category) => (
                        <label key={category} className={styles.checkboxLabel}>
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() =>
                              setSelectedCategories((prev) =>
                                toggleSelection(prev, category),
                              )
                            }
                          />
                          <span>{category}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className={styles.filterGroup}>
                <button
                  type="button"
                  className={styles.filterGroupToggle}
                  onClick={() => toggleSection("price")}
                  aria-expanded={openSections.price}
                >
                  <span>Price Range</span>
                  {openSections.price ? (
                    <FaChevronUp aria-hidden="true" />
                  ) : (
                    <FaChevronDown aria-hidden="true" />
                  )}
                </button>
                {openSections.price && (
                  <div className={styles.filterOptions}>
                    {PRICE_RANGES.map((range) => (
                      <label key={range.id} className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={selectedPriceRanges.includes(range.id)}
                          onChange={() =>
                            setSelectedPriceRanges((prev) =>
                              toggleSelection(prev, range.id),
                            )
                          }
                        />
                        <span>{range.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.filterGroup}>
                <button
                  type="button"
                  className={styles.filterGroupToggle}
                  onClick={() => toggleSection("search")}
                  aria-expanded={openSections.search}
                >
                  <span>Search Package</span>
                  {openSections.search ? (
                    <FaChevronUp aria-hidden="true" />
                  ) : (
                    <FaChevronDown aria-hidden="true" />
                  )}
                </button>
                {openSections.search && (
                  <div className={styles.searchInputWrap}>
                    <FaMagnifyingGlass
                      className={styles.searchIcon}
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      className={styles.searchInput}
                      placeholder="Search package..."
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      aria-label="Search health check packages"
                    />
                  </div>
                )}
              </div>
            </aside>
          </Col>

          <Col xs={12} lg={9}>
            <div className={styles.mainHeader}>

              <PageHeaderComponent
                title="Health Checkup Packages | Shija Hospitals"
              />

              {activeChips.length > 0 && (
                <div className={styles.chipsRow} aria-label="Active filters">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      className={styles.filterChip}
                      onClick={chip.onRemove}
                    >
                      <span>{chip.label}</span>
                      <FaXmark aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}

              <div className={styles.toolbarRow}>
                <p className={styles.packageCount}>
                  Health Check Packages{" "}
                  <span>
                    (<em>{filteredPackages.length}</em>)
                  </span>
                </p>
                <button
                  type="button"
                  className={styles.sortButton}
                  onClick={cycleSortOrder}
                >
                  {sortOrder === "asc" ? (
                    <FaArrowUpShortWide aria-hidden="true" />
                  ) : (
                    <FaArrowDownWideShort aria-hidden="true" />
                  )}
                  <span>{SORT_LABELS[sortOrder]}</span>
                </button>
              </div>
            </div>

            {loading ? (
              <div className={styles.statePanel} role="status">
                <Spinner animation="border" className={styles.stateSpinner} />
                <p>Loading health packages...</p>
              </div>
            ) : error ? (
              <Alert variant="danger" className={styles.errorAlert}>
                Unable to load health packages: {error}
              </Alert>
            ) : packageList.length === 0 ? (
              <div className={styles.statePanel}>
                <h2>No health packages available</h2>
                <p>Please check back later for updated health checkup packages.</p>
              </div>
            ) : filteredPackages.length === 0 ? (
              <div className={styles.statePanel}>
                <h2>No matching packages found</h2>
                <p>Try adjusting or clearing your filters to view all packages.</p>
                <Button
                  type="button"
                  variant="outline-success"
                  className={styles.resetButton}
                  onClick={clearAllFilters}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className={styles.packageGrid}>
                {filteredPackages.map((item, index) => {
                  const cardKey = item.id || `${item.package_name}-${index}`;
                  const category = getPackageCategory(item) || "Health Checkup";
                  const packageUrl = item.package_url
                    ? getHealthPackageListUrl(item.package_url)
                    : "";
                  const inclusions = item.key_inclusions || item.inclusions || "";
                  const ageRange = item.age_range || "All Ages";
                  const gender = item.gender || "Male, Female";
                  const location = item.location || "Shija Hospitals, Langol";

                  return (
                    <article key={cardKey} className={styles.packageCard}>
                      <header className={styles.cardHeader}>
                        <div className={styles.cardTitleGroup}>
                          <span className={styles.cardCategory}>{category}</span>
                          <h2>{item.package_name}</h2>
                        </div>
                        <strong className={styles.cardPrice}>
                          {formatPrice(item.package_price)}
                        </strong>
                      </header>

                      <div className={styles.cardBody}>
                        <p className={styles.cardDescription}>
                          {item.package_description ||
                            "Comprehensive preventive health screening tailored at Shija Hospitals."}
                        </p>

                        {inclusions && (
                          <p className={styles.cardInclusions}>
                            <strong>Key inclusions:</strong> {inclusions}
                          </p>
                        )}

                        {packageUrl && (
                          <a
                            href={packageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.brochureLink}
                          >
                            <FaFileLines aria-hidden="true" />
                            <span>View Package Brochure</span>
                          </a>
                        )}

                        <dl className={styles.metaGrid}>
                          <div>
                            <dt>Age Range</dt>
                            <dd>{ageRange}</dd>
                          </div>
                          <div>
                            <dt>Gender</dt>
                            <dd>{gender}</dd>
                          </div>
                          <div>
                            <dt>Location</dt>
                            <dd>{location}</dd>
                          </div>
                        </dl>

                        {!BOOKING_PHONE && phoneNoticeId === cardKey && (
                          <p className={styles.phoneNotice} role="status">
                            Phone booking helpline number will be updated shortly.
                          </p>
                        )}
                      </div>

                      <footer className={styles.cardActions}>
                        <a
                          href={BOOKING_PORTAL_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.bookButton}
                        >
                          <span>Book Package</span>
                          <FaArrowUpRightFromSquare aria-hidden="true" />
                        </a>

                        {BOOKING_PHONE ? (
                          <a
                            href={`tel:${BOOKING_PHONE}`}
                            className={styles.callButton}
                          >
                            <FaPhone aria-hidden="true" />
                            <span>Call To Book</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            className={styles.callButton}
                            onClick={() =>
                              setPhoneNoticeId((prev) =>
                                prev === cardKey ? null : cardKey,
                              )
                            }
                          >
                            <FaPhone aria-hidden="true" />
                            <span>Call To Book</span>
                          </button>
                        )}
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
}