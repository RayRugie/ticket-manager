import React, { useState, useEffect } from "react";
import "../styles/TicketForm.scss";

interface TicketFormProps {
  mode: "create" | "edit";
  initialData?: {
    id?: string;
    title: string;
    description: string;
    status: "open" | "in_progress" | "closed";
  };
  onSubmit: (data: {
    title: string;
    description: string;
    status: "open" | "in_progress" | "closed";
  }) => void;
  onCancel: () => void;
}

export default function TicketForm({
  mode,
  initialData,
  onSubmit,
  onCancel,
}: TicketFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"open" | "in_progress" | "closed">("open");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setStatus(initialData.status);
    } else {
      setTitle("");
      setDescription("");
      setStatus("open");
    }
  }, [initialData, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    setError("");
    onSubmit({ title, description, status });
  };

  return (
    <div className="ticket-form-container">
      <h3>{mode === "create" ? "Create New Ticket" : "Edit Ticket"}</h3>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="ticket-form">
        <label>
          Title
          <input
            type="text"
            placeholder="Enter ticket title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            placeholder="Describe the issue or task"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label>
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "open" | "in_progress" | "closed")}
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </label>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {mode === "create" ? "Create Ticket" : "Save Changes"}
          </button>
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
