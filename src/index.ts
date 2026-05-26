import { Command } from 'commander';
import { addTicket, listTickets, updateTicket, deleteTicket } from './ticketManager';

const program = new Command();

program
  .name('ticket')
  .description('Ticket Manager CLI')
  .version('1.0.0');

// ADD
program
  .command('add <title> <priority>')
  .description('Add a new ticket')
  .action((title, priority) => {
    const ticket = addTicket(title, priority);
    console.log(`Ticket added: [${ticket.id}] ${ticket.title} (${ticket.priority})`);
  });

// LIST
program
  .command('list')
  .description('List all tickets')
  .action(() => {
    const tickets = listTickets();
    if (tickets.length === 0) {
      console.log('No tickets found.');
      return;
    }
    tickets.forEach(t => {
      console.log(`[${t.id}] ${t.title} | ${t.priority} | ${t.status}`);
    });
  });

// UPDATE
program
  .command('update <id> <status>')
  .description('Update ticket status')
  .action((id, status) => {
    const ticket = updateTicket(id, status);
    if (!ticket) {
      console.log('Ticket not found.');
      return;
    }
    console.log(`Updated: [${ticket.id}] ${ticket.title} → ${ticket.status}`);
  });

// DELETE
program
  .command('delete <id>')
  .description('Delete a ticket')
  .action((id) => {
    const result = deleteTicket(id);
    if (!result) {
      console.log('Ticket not found.');
      return;
    }
    console.log(`Ticket ${id} deleted.`);
  });

program.parse();