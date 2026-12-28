export type Book = {
  title: string;
  author: string;
  cover: string;
};

export type BookCategory = {
  title: string;
  books: Book[];
};

export const BOOK_CATEGORIES: BookCategory[] = [
  {
    title: "Power & Influence",
    books: [
      {
        title: "The 48 Laws of Power",
        author: "Robert Greene",
        cover: "/books/48-laws-of-power.jpg",
      },
      {
        title: "The Art of Seduction",
        author: "Robert Greene",
        cover: "/books/art-of-seduction.jpg",
      },
      {
        title: "The Laws of Human Nature",
        author: "Robert Greene",
        cover: "/books/laws-of-human-nature.jpg",
      },
      {
        title: "Surrounded by Idiots",
        author: "Thomas Erikson",
        cover: "/books/surrounded-by-idiots.jpg",
      },
    ],
  },
  {
    title: "Mastery & Focus",
    books: [
      {
        title: "Mastery",
        author: "Robert Greene",
        cover: "/books/mastery.jpg",
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        cover: "/books/deep-work.jpg",
      },
      {
        title: "Limitless",
        author: "Jim Kwik",
        cover: "/books/limitless.jpg",
      },
    ],
  },
  {
    title: "Discipline & Grit",
    books: [
      {
        title: "No Excuses",
        author: "Brian Tracy",
        cover: "/books/no-excuses.jpg",
      },
      {
        title: "Can't Hurt Me",
        author: "David Goggins",
        cover: "/books/cant-hurt-me.jpg",
      },
      {
        title: "Unfuck Yourself",
        author: "Gary John Bishop",
        cover: "/books/unfuck-yourself.jpg",
      },
    ],
  },
  {
    title: "Meaning & Mind",
    books: [
      {
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        cover: "/books/mans-search-for-meaning.jpg",
      },
      {
        title: "The Power of Your Subconscious Mind",
        author: "Joseph Murphy",
        cover: "/books/power-of-your-subconscious-mind.jpg",
      },
    ],
  },
  {
    title: "Habits & Systems",
    books: [
      {
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        cover: "/books/7-habits.jpg",
      },
    ],
  },
  {
    title: "Attention & Dopamine",
    books: [
      {
        title: "Dopamine Detox",
        author: "Thibaut Meurisse",
        cover: "/books/dopamine-detox.jpg",
      },
      {
        title: "Digital Minimalism",
        author: "Cal Newport",
        cover: "/books/digital-minimalism.jpg",
      },
    ],
  },
  {
    title: "Creativity",
    books: [
      {
        title: "Steal Like an Artist",
        author: "Austin Kleon",
        cover: "/books/steal-like-an-artist.jpg",
      },
    ],
  },
  {
    title: "Big Ideas",
    books: [
      {
        title: "This Explains Everything",
        author: "John Brockman",
        cover: "/books/this-explains-everything.jpg",
      },
    ],
  },
];
