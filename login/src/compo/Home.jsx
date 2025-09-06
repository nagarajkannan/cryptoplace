import React, { useEffect, useState } from 'react';


import { collection, getDocs } from 'firebase/firestore';

function Home() {
  const [books, setBook] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');



  useEffect(() => {
    const url = 'https://fakestoreapi.com/products';
    const options = {
      method: 'GET',
     
    };

    const fetchBooks = async () => {
      try {
        const response = await fetch(url, options);
        const result = await response.json();
        setBook(result);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch books');
      }
    };

    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Book Search</h2>
      <label htmlFor="bookName">Enter the book name:</label>
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p>{error}</p>}

      <ul>
       {search && (
  <ul>
    {filteredBooks.length > 0 ? (
      filteredBooks.slice(0, 10).map((book, index) => (
        <li key={index}>{book.title}  Rate-{book.price}</li>
      ))
    ) : (
      <li>No books found</li>
    )}
  </ul>
)}
           
      
      </ul>
    </div>
  );
}

export default Home;
