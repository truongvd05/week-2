import {
    addTicket,
    listTickets,
    updateTicket,
    deleteTicket,
} from "../src/ticketManager";

describe("Ticket Manager", () => {
    // Test ADD
    it("should add a new ticket", () => {
        const ticket = addTicket("Fix login bug", "high");
        expect(ticket.title).toBe("Fix login bug");
        expect(ticket.priority).toBe("high");
        expect(ticket.status).toBe("todo");
        expect(ticket.id).toBeDefined();
    });

    // Test LIST
    it("should return list of tickets", () => {
        const tickets = listTickets();
        expect(Array.isArray(tickets)).toBe(true);
    });
});

// Test UPDATE
  it('should update ticket status', () => {
    const ticket = addTicket('Fix logout bug', 'medium');
    const updated = updateTicket(ticket.id, 'in-progress');
    expect(updated?.status).toBe('in-progress');
  });

  // Test DELETE
  it('should delete a ticket', () => {
    const ticket = addTicket('Fix navbar bug', 'low');
    const result = deleteTicket(ticket.id);
    expect(result).toBe(true);
  });

  // Test DELETE không tồn tại
  it('should return false when deleting non-existent ticket', () => {
    const result = deleteTicket('999999');
    expect(result).toBe(false);
  });