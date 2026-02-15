import { render, screen } from "@testing-library/react";
import KanbanBoard from "../../components/KanbanBoard";

test("renders title", () => {
  render(<KanbanBoard />);
  expect(screen.getByText(/WebSocket Kanban Board/i)).toBeInTheDocument();
});
