export default function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto pt-10 md:max-w-3xl">
      {children}
    </div>
  );
}
