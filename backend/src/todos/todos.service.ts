import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';
import OpenAI from 'openai';

@Injectable()
export class TodosService {
  private openai: OpenAI | null = null;

  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) {
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
  }

  async create(createTodoDto: CreateTodoDto) {
    const todo = this.todosRepository.create(createTodoDto);
    
    if (todo.problem_desc && this.openai) {
      try {
        const response = await this.openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: `Solusi singkat 1 kalimat: ${todo.problem_desc}` }],
          max_tokens: 60,
        });
        todo.ai_recommendation = response.choices[0]?.message?.content || 'No specific advice.';
      } catch (e) {
        console.log('AI Error:', e);
        todo.ai_recommendation = 'AI Service Unavailable';
      }
    }

    return this.todosRepository.save(todo);
  }

  findAll(search?: string) {
    if (search) {
      return this.todosRepository.find({ 
        where: { title: ILike(`%${search}%`) },
        order: { created_at: 'DESC' }
      });
    }
    return this.todosRepository.find({ order: { created_at: 'DESC' } });
  }

  findOne(id: string) {
    return this.todosRepository.findOneBy({ id });
  }

  async update(id: string, updateTodoDto: UpdateTodoDto) {
    await this.todosRepository.update(id, updateTodoDto);
    return this.findOne(id);
  }

  remove(id: string) {
    return this.todosRepository.delete(id);
  }
}