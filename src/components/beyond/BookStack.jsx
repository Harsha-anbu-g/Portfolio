/* The bookshelf as a pile of spines, the one being read now on top.
   Each spine's width, offset and colour is set in beyond.css. */
export default function BookStack({ books }) {
  return (
    <ul className="book-stack">
      {books.map((book) => (
        <li key={book.title} className="book">
          <span className="book-title">{book.title}</span>
          <span className="book-author">{book.author}</span>
          {book.current && <span className="book-now">Reading now</span>}
        </li>
      ))}
    </ul>
  );
}
