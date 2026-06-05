import { createElement, Pencil } from "lucide";

// Convierte un icono de lucide en SVG listo para insertar en HTML string.
const iconSVG = (icon, attrs = {}) => createElement(icon, attrs).outerHTML;

// Renderiza una tarjeta de ticket para la vista de cliente.
export function ticketCard(ticket) {
    // El cliente puede editar si no hay tecnico asignado o si el ticket esta cerrado/resuelto.
    const isClosed = ticket.status == "Denied" || ticket.status == "cerrado" || ticket.status == "Accepted" || ticket.status == "Solucionado";
    const canEdit = !ticket.Technician || isClosed;
    const editButton = canEdit ? `<button class="action-btn edit" data-ticket-id="${ticket.id}" title="Editar">${iconSVG(Pencil)}</button>` : "";

    return `<article class="ticket-card">
            <header class="card-header">
                <span class="tag tag-red">Status: ${ticket.status}</span>
                <span class="priority priority-urgent">ID: ${ticket.id}</span>
            </header>

            <h3 class="card-title">${ticket.workspace}</h3>
            <p class="card-cat">${ticket.reason}</p>

            <footer class="card-footer">
            <address class="requester">
                
                <p>
                <span class="ticket-id">Inicio: ${ticket.startHour} - </span> 
                <span class="ticket-id">Final: ${ticket.endHour}</span>
                </p>
            </address>
            <div class="action-btns">
                ${editButton}
                
            </div>
            </footer>
     </article>`
}
