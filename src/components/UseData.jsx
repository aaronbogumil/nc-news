import fetchData from "./fetchData";
import { useEffect, useState } from "react";

export default function UseData() {
  const theData = fetchData();
  const newData = theData.map((article)=>{return <li className="articles" key={article.article_id}><img className="articleImages" src={article.article_img_url}></img><ul className="central-list"><li >{article.title}</li><li >{article.topic}</li><li >{article.author}</li><li >{article.created_at.slice(0,10)}</li></ul><button type="button">Read Article</button></li>})
  return <ul>{newData}</ul>;
}
