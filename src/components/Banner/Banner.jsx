import React from 'react';
import bookimage from "../../assets/books.jpg";   

const Banner = () => {
  return (
    <div>
      <div>
        <h1>Books to freshen up your bookshelf</h1>
        <button>View The List</button>
      </div>

      <div>
       
        <img src={bookimage} alt="Books" />  
      </div>
    </div>
  );
}

export default Banner;
