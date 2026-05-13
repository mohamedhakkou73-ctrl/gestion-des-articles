import { ArticlesService } from './articles.service';
import type { Article } from './article.model';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    findAll(): Article[];
    create(article: Partial<Article>): Article;
    remove(id: string): void;
    clear(): void;
}
