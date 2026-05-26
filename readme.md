# Ticket Manager CLI

A simple CLI tool to manage tickets, built with TypeScript and TDD.

## Installation

```bash
npm install
```

## Usage

### Add a ticket

```bash
npx ts-node src/index.ts add "<title>" <priority>
# priority: low | medium | high

# Example
npx ts-node src/index.ts add "Fix login bug" high
```

### List all tickets

```bash
npx ts-node src/index.ts list
```

### Update ticket status

```bash
npx ts-node src/index.ts update <id> <status>
# status: todo | in-progress | done

# Example
npx ts-node src/index.ts update 1779754822862 in-progress
```

### Delete a ticket

```bash
npx ts-node src/index.ts delete <id>

# Example
npx ts-node src/index.ts delete 1779754822862
```

## Tech Stack

- TypeScript
- Commander.js
- Jest + ts-jest

## Development

### Run tests

```bash
npm test
```

### Watch mode

```bash
npm run test:watch
```

## Project Structure

```
week-2/
├── src/
│   ├── index.ts          # CLI entry point
│   └── ticketManager.ts  # Core logic
├── tests/
│   └── ticketManager.test.ts
├── data/
│   └── tickets.json      # Local data storage
├── tsconfig.json
└── package.json
```
