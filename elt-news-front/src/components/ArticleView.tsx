import IndvArticle from "./assets/IndvArticle";
import type { article } from "@/models/article";
import './ArticleView.css'

type passedArticle = Pick<article, 'id' | 'payload' | 'url'>

interface props {
    articles: passedArticle[] | null;
}

function ArticleView({articles}: props) {
    return(
        <>
        <div id="articleBox" className="flex flex-wrap my-8 rounded-lg overflow-auto justify-start">
            {
                articles?.map((article: passedArticle) => (
                    <IndvArticle key={article.id} Name={article.payload.title} Content={article.url} />
                ))
            }
        </div>
        </>
    )
}

export default ArticleView;