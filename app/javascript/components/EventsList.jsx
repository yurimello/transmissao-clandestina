import { useState, useEffect, useRef, useCallback } from "react";
import EventCard from "./EventCard";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);
  const filtersRef = useRef({ search, location, date });

  function buildQuery(pageNum, filters) {
    const q = new URLSearchParams({ page: pageNum });
    if (filters.search)   q.set("search", filters.search);
    if (filters.location) q.set("location", filters.location);
    if (filters.date)     q.set("date", filters.date);
    return `/api/events?${q}`;
  }

  const fetchEvents = useCallback(async (pageToLoad, filters, replace = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(buildQuery(pageToLoad, filters), {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Erro ao carregar eventos");
      const data = await res.json();
      setEvents((prev) => replace ? data.events : [...prev, ...data.events]);
      setHasMore(pageToLoad < data.meta.total_pages);
      setPage(pageToLoad + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchEvents(1, filtersRef.current, true);
  }, []);

  // Reset when filters change (with debounce for search)
  useEffect(() => {
    const filters = { search, location, date };
    filtersRef.current = filters;
    const timer = setTimeout(() => {
      setEvents([]);
      setPage(1);
      setHasMore(true);
      fetchEvents(1, filters, true);
    }, search ? 400 : 0);
    return () => clearTimeout(timer);
  }, [search, location, date]);

  // Infinite scroll
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
          fetchEvents(page, filtersRef.current, false);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, page, fetchEvents]);

  return (
    <div className="events-page">
      <header className="events-header">
        <h1>Transmissões Clandestinas</h1>
        <p>Próximos eventos</p>
      </header>

      <div className="events-filters">
        <input
          className="filter-input"
          type="search"
          placeholder="Buscar por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          className="filter-input"
          type="text"
          placeholder="Filtrar por local..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          className="filter-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {(search || location || date) && (
          <button
            className="filter-clear"
            onClick={() => { setSearch(""); setLocation(""); setDate(""); }}
          >
            Limpar
          </button>
        )}
      </div>

      <main className="events-main">
        {events.length === 0 && !loading && !error && (
          <div className="events-state">
            <p>Nenhum evento encontrado.</p>
          </div>
        )}

        {error && (
          <div className="events-state events-state--error">
            <p>{error}</p>
            <button onClick={() => fetchEvents(page, filtersRef.current, false)}>Tentar novamente</button>
          </div>
        )}

        <div className="events-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div ref={sentinelRef} className="events-sentinel" />

        {loading && (
          <div className="events-state">
            <p>Carregando...</p>
          </div>
        )}

        {!hasMore && events.length > 0 && (
          <div className="events-state events-state--end">
            <p>Todos os eventos carregados</p>
          </div>
        )}
      </main>
    </div>
  );
}
