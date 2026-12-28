import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import type { Book } from "../data/books";
import { BOOK_CATEGORIES } from "../data/books";
import { BookCover } from "./book-cover";

export function Books() {
  return (
    <div className="space-y-12">
      {BOOK_CATEGORIES.map((category) => (
        <Panel
          key={category.title}
          id={`books-${slugify(category.title)}`}
        >
          <PanelHeader>
            <PanelTitle className="text-2xl">
              {category.title}
              <PanelTitleSup>({category.books.length})</PanelTitleSup>
            </PanelTitle>
          </PanelHeader>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 px-4 pb-2 pt-2 sm:grid-cols-3 md:grid-cols-4">
            {category.books.map((book) => (
              <BookItem key={book.title} book={book} />
            ))}
          </div>
        </Panel>
      ))}
    </div>
  );
}

function BookItem({ book }: { book: Book }) {
  return (
    <div className="group/book-item flex flex-col gap-2.5">
      <BookCover src={book.cover} title={book.title} />

      <div className="min-w-0">
        <h3 className="text-sm leading-snug font-medium text-balance">
          {book.title}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {book.author}
        </p>
      </div>
    </div>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
