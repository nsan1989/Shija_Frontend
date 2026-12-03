import { Link } from "react-router-dom";
import styles from "./events_view.module.css";
import { getEventsData, getEventsUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import SkeletonComponent from "../skeleton-component/SkeletonComponent";

export default function EventsViewComponent() {
  const { data, loading, error } = useApiData(getEventsData, {
    initialData: [],
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });
  const events = Array.isArray(data) ? data : [];

  return (
    <section
      className={styles.eventWrapperStyles}
      aria-labelledby="events-heading"
    >
      <header className={styles.eventHeader}>
        <h2 id="events-heading">Events</h2>
      </header>

      {loading ? (
        <SkeletonComponent
          variant="rounded"
          count={3}
          height="10rem"
          gap="1rem"
        />
      ) : error ? (
        <p className={styles.statusMessage} role="alert">
          Unable to load events: {error}
        </p>
      ) : events.length === 0 ? (
        <p className={styles.statusMessage}>No events available.</p>
      ) : (
        <div className={styles.eventGrid}>
          {events.map((event, index) => {
            const eventName = event.event_name || "Event";
            const eventKey = event.id || `${eventName}-${index}`;
            const imageUrl = event.image ? getEventsUrl(event.image) : "";

            return (
              <article className={styles.eventCard} key={eventKey}>
                {imageUrl && (
                  <img
                    className={styles.eventImage}
                    src={imageUrl}
                    alt={event.image_alt || eventName}
                    loading="lazy"
                  />
                )}
                <div className={styles.eventDetails}>
                  <h3 className={styles.eventName}>
                    {event.path ? (
                      <Link className={styles.eventLinkStyles} to={event.path}>
                        {eventName}
                      </Link>
                    ) : (
                      eventName
                    )}
                  </h3>
                  {event.start_date && (
                    <p className={styles.eventMeta}>
                      <span>Date of event:</span> {event.start_date}
                    </p>
                  )}
                  {event.event_timing && (
                    <p className={styles.eventMeta}>
                      <span>Event timing:</span> {event.event_timing}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
