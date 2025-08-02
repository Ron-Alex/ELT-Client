import IndvArticle from "./assets/IndvArticle";
import type { article } from "@/models/article";
import './ArticleView.css'

type passedArticle = Pick<article, 'id' | 'payload' | 'url' | 'fetchedAt'>

interface props {
    articles: passedArticle[] | null;
}

function ArticleView({articles}: props) {
    return(
        <>
        <div id="articleBox" className="flex flex-wrap my-8 rounded-lg overflow-auto justify-start">
            {
                articles?.map((article: passedArticle) => (
                    <IndvArticle key={article.id} Source={article.payload.source} Title={article.payload.title} Content={article.url} Date={article.fetchedAt} />
                ))
            }
        </div>
        </>
    )
}

export default ArticleView;