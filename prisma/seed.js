import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const seedTodos = [
  { title: 'Review today’s priorities', listName: 'today' },
  { title: 'Send design feedback to Maya', listName: 'work' },
  { title: 'Book dinner reservation for Friday', listName: 'personal' },
  { title: 'Prep notes for the team standup', listName: 'work' },
  { title: 'Refill vitamins and groceries', listName: 'personal' },
];

async function main() {
  const count = await prisma.todo.count();
  if (count > 0) return;

  await prisma.todo.createMany({ data: seedTodos });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
