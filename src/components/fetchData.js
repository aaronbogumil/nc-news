import { useEffect, useState, useParams } from "react";

export default function fetchData(articleID = '') {
  
  const url = 'https://northcoders-news-be-590o.onrender.com/api/articles/';
  const [fetchData, setFetchData] = useState([]);
  
  useEffect(() => {
    fetch(url)
      .then((res) => {
        return res.json();
      })
      .then(({ articles }) => {
        setFetchData(articles);
        return articles;
      });
  }, []);
  return fetchData;
}
