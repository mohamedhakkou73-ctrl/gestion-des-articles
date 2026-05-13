import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import type { Article } from './article.model';

@Controller('articles')
export class ArticlesController {
	constructor(private readonly articlesService: ArticlesService) {}

	@Get()
	findAll(): Article[] {
		return this.articlesService.findAll();
	}

	@Post()
	create(@Body() article: Partial<Article>): Article {
		return this.articlesService.create(article);
	}

	@Delete(':id')
	remove(@Param('id') id: string): void {
		this.articlesService.remove(id);
	}

	@Delete()
	clear(): void {
		this.articlesService.clear();
	}
}
