import { createRoot } from "react-dom/client";
import EventsList from "./components/EventsList";

const container = document.getElementById("events-root");
if (container) {
  createRoot(container).render(<EventsList />);
}
