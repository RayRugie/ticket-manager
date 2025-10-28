import React from "react";
import "../styles/TicketCard.scss";

interface TicketCardProps {
  id: string;
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
  createdAt: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TicketCard({
  id,
  title,
  description,
  status,
  createdAt,
  onEdit,
  onDelete,
}: TicketCardProps) {
  return (
    <div className="ticket-card">
      <div className="ticket-header">
        <h3>{title}</h3>
        <span className={`status-tag ${status}`}>{status.replace('_', ' ')}</span>
      </div>

      <p className="ticket-desc">{description}</p>

      <div className="ticket-footer">
        <p className="ticket-date">
          Created: {new Date(createdAt).toLocaleDateString()}
        </p>

        <div className="ticket-actions">
          <button className="edit-btn" onClick={() => onEdit(id)}>
            ✏️ Edit
          </button>
          <button className="delete-btn" onClick={() => onDelete(id)}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}
