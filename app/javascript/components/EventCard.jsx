export default function EventCard({ event }) {
  const date = new Date(event.date + "T12:00:00");
  const formatted = date.toLocaleDateString("pt-BR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="event-card">
      {event.cover_picture_url ? (
        <div className="event-card__cover">
          <img src={event.cover_picture_url} alt={event.title} />
        </div>
      ) : (
        <div className="event-card__cover event-card__cover--placeholder">
          <span>TC</span>
        </div>
      )}
      <div className="event-card__body">
        <time className="event-card__date" dateTime={event.date}>
          {formatted}
        </time>
        <h2 className="event-card__title">{event.title}</h2>
        <p className="event-card__location">📍 {event.location}</p>
        {event.description && (
          <p className="event-card__description">{event.description}</p>
        )}
      </div>
    </article>
  );
}
