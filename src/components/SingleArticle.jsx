import { useEffect, useState } from "react";
import { useParams } from "react-router";
import fetchSingleData from "./fetchSingleArticle";

export default function SingleArticle() {
  const { article_id } = useParams();
  const [fetchArticle, setFetchArticle] = useState(null);
  const [likedPost, setLikedPost] = useState(false);
  const [fetchArticleComments, setFetchArticleComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setIsLoading(true);
    fetchSingleData(article_id).then(({ article }) => {
      setFetchArticle(article);
      setIsLoading(false);
    });
    setIsLoading(true);
    fetchSingleData(article_id + "/comments").then(({ comments }) => {
      setFetchArticleComments(comments);
      setIsLoading(false);
    });
  }, []);
  if (isLoading) {
    return <p>loading</p>;
  }
  return (
    <div>
      <p>{fetchArticle[0].title}</p>
      <p>{fetchArticle[0].topic}</p>
      <p>{fetchArticle[0].body}</p>
      <p>{fetchArticle[0].author}</p>
      <img className="article-image-single" src={fetchArticle[0].article_img_url} />
      <ul>
        {fetchArticleComments.map((comment) => {
          return <li className="comments" key={comment.comment_id}><p>{comment.body}</p><p>Upvotes:{comment.votes} User:{comment.author}</p><button type="button" onClick={()=>{if(likedPost === false){setLikedPost(true); comment.votes+=1}else{setLikedPost(false); comment.votes-=1}}}>Upvote</button ></li>
        })}
      </ul>
    </div>
  );
}
