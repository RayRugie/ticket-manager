import { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import { supaAuth } from "../utils/auth";
import TicketCard from "../components/TicketCard";
import TicketForm from "../components/TicketForm";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Tickets.scss";
import Footer from "../components/Footer";

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
  created_at: string;
  updated_at: string;
  email: string;
}

export default function Tickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets();
  }, []);

  // ✅ Fetch tickets
  const fetchTickets = async () => {
    try {
      setLoading(true);
      const user = await supaAuth.getUser();
        console.log("Authenticated user:", user);
      const userEmail = user?.email;

      if (!userEmail) {
        toast.error("User not found. Please log in again.");
        return;
      }

      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .eq("email", userEmail)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setTickets(data || []);
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Create or update a ticket
  const handleSaveTicket = async (ticketData: Partial<Ticket>) => {
    try {
      const user = await supaAuth.getUser();
      const userEmail = user?.email;

      if (!userEmail) {
        toast.error("Session expired. Please log in again.");
        return;
      }

      if (!ticketData.title || !ticketData.description || !ticketData.status) {
        toast.error("All fields are required");
        return;
      }

      if (selectedTicket) {
        // 🔄 Update
        const { error } = await supabase
          .from("tickets")
          .update({
            title: ticketData.title,
            description: ticketData.description,
            status: ticketData.status,
            updated_at: new Date().toISOString(),
          })
          .eq("id", selectedTicket.id)
          .eq("email", userEmail);

        if (error) throw error;

        toast.success("✅ Ticket updated successfully!");
        setSelectedTicket(null);
      } else {
        // 🆕 Create
        const { error } = await supabase.from("tickets").insert([
          {
            title: ticketData.title,
            description: ticketData.description,
            status: ticketData.status,
            email: userEmail,
          },
        ]);

        if (error) throw error;

        toast.success("🎟️ Ticket created successfully!");
      }

      fetchTickets();
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Something went wrong while saving the ticket.");
    }
  };

  // 🗑️ Delete ticket
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this ticket?")) return;

    try {
      const { error } = await supabase.from("tickets").delete().eq("id", id);
      if (error) throw error;
      toast.success("🗑️ Ticket deleted successfully!");
      fetchTickets();
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete ticket.");
    }
  };

  // ✏️ Edit
  const handleEdit = (id: string) => {
    const ticket = tickets.find((t) => t.id === id);
    if (ticket) setSelectedTicket(ticket);
  };

  return (
    <div className="tickets-page">
       <button className="back-button" onClick={() => navigate("/dashboard")}>
        ←  Back
      </button>
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="tickets-container">
        <h1>🎫 Ticket Management</h1>
        <p>Manage your tickets — create, edit, and resolve issues easily.</p>

        <TicketForm
            mode={selectedTicket ? "edit" : "create"}
            initialData={
              selectedTicket
                ? {
                    id: selectedTicket.id,
                    title: selectedTicket.title,
                    description: selectedTicket.description,
                    status: selectedTicket.status,
                  }
                : undefined
            }
            onSubmit={handleSaveTicket}
            onCancel={() => setSelectedTicket(null)}
          />

        <div className="tickets-list">
          {loading ? (
            <p className="loading">Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <p className="no-tickets">No tickets found. Create one above!</p>
          ) : (
            tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                id={ticket.id}
                title={ticket.title}
                description={ticket.description}
                status={ticket.status}
                createdAt={ticket.created_at}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
