import fetchData from "./fetchData";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function UseData() {
  const theData = fetchData();
  const newData = theData.map((article) => {
    return (
      <li className="articles" key={article.article_id}>
        <img className="articleImages" src={article.article_img_url}></img>
        <ul className="central-list">
          <li>{article.title}</li>
          <li>
            Topic: {article.topic} Comments:{article.comment_count} Votes:{article.votes}{" "}
          </li>
          <li>User: {article.author}</li>
          <li>Posted: {article.created_at.slice(0, 10)}</li>
        </ul>
        <Link to={"/api/articles/" + article.article_id}>Read Article</Link>
      </li>
    );
  });
  return <ul>{newData}</ul>;
}
