export interface Author {
    username: string;
    image: string;
    following: boolean;
    bio?: string;
}

export interface Article {
    slug: string;
    title: string;
    description: string;
    body: string;
    createdAt: string;
    updatedAt: string;
    tagList: string[];
    favorited: boolean;
    favoritesCount: number;
    author: Author;
}

export interface ArticlesResponseDto {
    articles: Article[];
    articlesCount: number;
}

export class ArticlesSummary {
    private totalArticles: number;
    private totalFavorites: number;
    private listOfAuthorsWithArticlesCount: { [key: string]: number };

    public constructor(articlesResponse: ArticlesResponseDto) {
        this.totalArticles = articlesResponse.articles.length;
        this.totalFavorites = articlesResponse.articles.reduce((acc: number, article: Article) => acc + (article.favorited ? 1 : 0), 0);
        this.listOfAuthorsWithArticlesCount = articlesResponse.articles.reduce((acc: { [key: string]: number }, article: Article) => {
            acc[article.author.username] = (acc[article.author.username] || 0) + 1;
            return acc;
        }, {});
    }

    public getSummary(): string {
        return `totalArticles: ${this.totalArticles},
            totalFavorites: ${this.totalFavorites},
            listOfAuthorsWithArticlesCount: ${JSON.stringify(this.listOfAuthorsWithArticlesCount)}  
        `;
    }
}
