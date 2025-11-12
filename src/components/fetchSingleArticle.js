import { useEffect, useState, useParams } from "react";

export default function fetchSingleData(articleID) {
    return fetch(`https://northcoders-news-be-590o.onrender.com/api/articles/${articleID}`)
      .then((res) => {
        return res.json();
      })
}

