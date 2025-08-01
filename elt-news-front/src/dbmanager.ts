import type { article } from "./models/article";

export class dbManager{
    async pullArticles(){
        const response = await fetch("http://localhost:3000/news", {
            method: "get"
        });
        if(!response.ok){
            throw new Error("BOMBED");
        }
        const data = await response.json();
        const parsedArticles = data.map((article: article) => ({
            id: article.id,
            payload: article.payload,
            url: article.url
        }))
        return parsedArticles;  
    }
}