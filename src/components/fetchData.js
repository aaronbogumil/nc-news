import { useEffect, useState, useParams } from "react";

export default function fetchData() {
  const url = "https://northcoders-news-be-590o.onrender.com";
  const params = useParams||"/api/articles"
  console.log(params)
  const [fetchData, setFetchData] = useState([]);
  useEffect(() => {
    fetch(url + params)
      .then((res) => {
        return res.json();
      })
      .then(({ articles }) => {
        console.log(articles);
        setFetchData(articles);
        return articles;
      });
  }, []);
  return fetchData;
}
