import { Injectable } from '@nestjs/common';
import { Article } from './article.model';

@Injectable()
export class ArticlesService {
  private articles: Article[] = [];

  findAll(): Article[] {
    return this.articles;
  }

  create(article: Partial<Article>): Article {
    const newArticle: Article = {
      id: Date.now().toString(),
      // On ajoute "|| ''" pour garantir que ce sera une string
      title: article.title || 'Sans titre', 
      description: article.description || '',
      date: new Date().toLocaleDateString('fr-FR'),
    };
    this.articles.push(newArticle);
    return newArticle;
  }

  remove(id: string) {
    this.articles = this.articles.filter(art => art.id !== id);
  }

  clear() {
    this.articles = [];
  }
}