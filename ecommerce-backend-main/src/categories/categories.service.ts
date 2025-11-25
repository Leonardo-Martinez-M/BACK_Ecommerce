import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import storage = require('../utils/cloud_storage');
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { Repository } from 'typeorm';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  // Método para crear una nueva categoría
  async create(file: Express.Multer.File, category: CreateCategoryDto) {
    const url = await storage(file, file.originalname);

    if (url === undefined && url === null) {
      throw new HttpException(
        'La imagen no se pudo guardar',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    category.image = url;
    const newCategory = this.categoriesRepository.create(category);
    return this.categoriesRepository.save(newCategory);
  }

  // Método para obtener todas las categorías
  getAllCategories() {
    return this.categoriesRepository.find();
  }

  // Método para obtener una categoría por ID
  async getCategoryById(id: number) {
    const categoryFound = await this.categoriesRepository.findOneBy({ id });

    if (!categoryFound) {
      throw new HttpException('La categoria no existe', HttpStatus.NOT_FOUND);
    }

    return categoryFound;
  }

  // Método para actualizar una categoría sin cambiar la imagen
  async updateCategoryNotImage(id: number, category: UpdateCategoryDto) {
    const categoryFound = await this.categoriesRepository.findOneBy({ id: id });

    if (!categoryFound) {
      throw new HttpException('La categoria no existe', HttpStatus.NOT_FOUND);
    }

    const updatedCategory = Object.assign(categoryFound, category);
    return this.categoriesRepository.save(updatedCategory);
  }

  // Método para actualizar una categoría con una nueva imagen
  async updateCategoryWithImage(
    file: Express.Multer.File,
    id: number,
    category: UpdateCategoryDto,
  ) {
    const url = await storage(file, file.originalname);

    if (url === undefined && url === null) {
      throw new HttpException(
        'La imagen no se pudo guardar',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const categoryFound = await this.categoriesRepository.findOneBy({ id: id });

    if (!categoryFound) {
      throw new HttpException('La categoria no existe', HttpStatus.NOT_FOUND);
    }

    category.image = url;
    const updatedCategory = Object.assign(categoryFound, category);
    return this.categoriesRepository.save(updatedCategory);
  }

  // Método para eliminar una categoría
  async deleteCategory(id: number) {
    const categoryFound = await this.categoriesRepository.findOneBy({ id: id });

    if (!categoryFound) {
      throw new HttpException('La categoria no existe', HttpStatus.NOT_FOUND);
    }

    return this.categoriesRepository.delete(id);
  }
}
