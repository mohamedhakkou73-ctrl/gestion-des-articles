import { Article } from './article.model';
export declare class ArticlesService {
    private articles;
    findAll(): Article[];
    create(article: Partial<Article>): Article;
    remove(id: string): void;
    clear(): void;
}
