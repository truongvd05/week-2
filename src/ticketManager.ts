import fs from 'fs';
import path from 'path';

export interface Ticket {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
}
const dataPath = path.join(__dirname, '../data/tickets.json');

function readTickets(): Ticket[] {
  if (!fs.existsSync(dataPath)) return [];
  const data = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(data);
}

function writeTickets(tickets: Ticket[]): void {
  fs.writeFileSync(dataPath, JSON.stringify(tickets, null, 2));
}

export function addTicket(title: string, priority: 'low' | 'medium' | 'high'): Ticket {
  const tickets = readTickets();
  const ticket: Ticket = {
    id: Date.now().toString(),
    title,
    priority,
    status: 'todo',
    createdAt: new Date().toISOString(),
  };
  tickets.push(ticket);
  writeTickets(tickets);
  return ticket;
}

export function listTickets(): Ticket[] {
  return readTickets();
}

export function updateTicket(id: string, status: 'todo' | 'in-progress' | 'done'): Ticket | null {
  const tickets = readTickets();
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return null;
  ticket.status = status;
  writeTickets(tickets);
  return ticket;
}

export function deleteTicket(id: string): boolean {
  const tickets = readTickets();
  const index = tickets.findIndex(t => t.id === id);
  if (index === -1) return false;
  tickets.splice(index, 1);
  writeTickets(tickets);
  return true;
}