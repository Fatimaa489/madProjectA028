export const requests = [
  {
    id: 'r1',
    direction: 'received',
    book: 'Clean Code',
    person: 'Hamza Ali',
    type: 'Lend',
    status: 'Pending',
  },
  {
    id: 'r2',
    direction: 'received',
    book: 'Atomic Habits',
    person: 'Sara Khan',
    type: 'Exchange',
    status: 'Pending',
  },
  {
    id: 'r3',
    direction: 'received',
    book: 'Discrete Mathematics',
    person: 'Bilal Ahmed',
    type: 'Lend',
    status: 'Accepted',
  },
  {
    id: 'r4',
    direction: 'sent',
    book: 'Peer-e-Kamil',
    person: 'Zainab Noor',
    type: 'Exchange',
    status: 'Pending',
  },
  {
    id: 'r5',
    direction: 'sent',
    book: 'Database Systems',
    person: 'Usman Raza',
    type: 'Lend',
    status: 'Accepted',
  },
];

export function hasRequested(bookId) {
  return requests.some(
    (item) => item.direction === 'sent' && item.bookId === bookId
  );
}

export function addRequest(book) {
  requests.unshift({
    id: 'r' + Date.now(),
    direction: 'sent',
    bookId: book.id,
    book: book.title,
    person: book.owner,
    type: book.type,
    status: 'Pending',
  });
}

export function setStatus(id, status) {
  const item = requests.find((req) => req.id === id);
  if (item) {
    item.status = status;
  }
}