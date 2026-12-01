import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./events_view.module.css";
import { getEventsData } from "../../services/apiService";

export default function EventsViewComponent() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true);
            try {
                const data = await getEventsData();
                setEvents(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) {
        return <p role="status">Loading events...</p>;
    }

    if (error) {
        return <p role="alert">Unable to load events: {error}</p>;
    }

    if (events.length === 0) {
        return <p>No events available.</p>;
    }

    return (
        <div className={`events-wrapper ${styles.eventWrapperStyles}`}>
            <div className="event-title">
                <h3 className="fw-bold">Events</h3>
            </div>
            <hr />
            {events.map((item, index) => (
                <div key={item.id || `${item.event_name}-${index}`}>
                    <div className="event-items">
                        <p className="mb-0">
                            Date of Event&#58;&nbsp;{item.start_date}
                        </p>
                        <Link
                            className={`${styles.eventLinkStyles}`}
                            to={item.event_name}
                        >
                            {item.event_name}
                        </Link>
                    </div>
                    <hr />
                </div>
            ))}
        </div>
    );
}
