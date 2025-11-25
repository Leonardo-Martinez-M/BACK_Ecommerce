import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './product.entity';
import { Like, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import {
  IPaginationOptions,
  Pagination,
  paginate,
} from 'nestjs-typeorm-paginate';
import * as storage from '../utils/cloud_storage';
import { ProductImage } from './product-image.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productsRepository: Repository<Product>,
    @InjectRepository(ProductImage)
    private productImagesRepository: Repository<ProductImage>,
  ) { }

  async getAllProducts() {
    return this.productsRepository.find({ relations: ['images'] });
  }

  async getProductById(id: number) {
    const productFound = await this.productsRepository.findOne({
      where: { id },
      relations: ['images'],
    });
    if (!productFound) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return productFound;
  }

  async getProductsByCategory(id_category: number) {
    // Se añaden las relaciones con las imágenes para mantener la consistencia con otras consultas.
    return this.productsRepository.find({
      where: { id_category: id_category },
      relations: ['images'],
    });
  }

  async paginate(options: IPaginationOptions): Promise<Pagination<Product>> {
    return paginate<Product>(this.productsRepository, options, {
      relations: ['images'],
    });
  }

  async getProductsByName(name: string) {
    return this.productsRepository.find({
      where: { name: Like(`%${name}%`) },
      relations: ['images'],
    });
  }

  // Se cambia el nombre a 'create' para reflejar que se crea una sola entidad.
  // La operación se envuelve en una transacción para garantizar la atomicidad.
  // Si falla el guardado de una imagen, se revierte la creación del producto.
  async create(
    files: Array<Express.Multer.File>,
    product: CreateProductDto,
  ) {
    if (!files || files.length === 0) {
      throw new HttpException(
        'Las imagenes son obligatorias',
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.productsRepository.manager.transaction(async (transactionalEntityManager) => {
      const { images, ...productDetails } = product;
      const newProduct = this.productsRepository.create(productDetails);
      const savedProduct = await transactionalEntityManager.save(newProduct);

      const imagePromises = files.map(async (file) => {
        const url = await storage(file, file.originalname);
        if (url) {
          const productImage = this.productImagesRepository.create({
            url: url,
            id_product: savedProduct.id,
          });
          return transactionalEntityManager.save(productImage);
        }
      });

      await Promise.all(imagePromises);

      // Se usa `findOne` en lugar de `getProductById` para reutilizar la transacción.
      return transactionalEntityManager.findOne(Product, { where: { id: savedProduct.id }, relations: ['images'] });
    });
  }

  // Se unifican 'updateProducts' y 'updateProductsWithImages' en un solo método 'update'.
  // La operación se envuelve en una transacción para garantizar que todas las operaciones
  // (actualización del producto, actualización y adición de imágenes) se completen con éxito o fallen juntas.
  async update(
    files: Array<Express.Multer.File>,
    id: number,
    product: UpdateProductDto,
  ) {
    return this.productsRepository.manager.transaction(async (transactionalEntityManager) => {
      const productFound = await transactionalEntityManager.findOne(Product, { where: { id } });
      if (!productFound) {
        throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
      }

      const updatedProduct = Object.assign(productFound, product);
      await transactionalEntityManager.save(updatedProduct);

      if (!files || files.length === 0) {
        return transactionalEntityManager.findOne(Product, { where: { id }, relations: ['images'] });
      }

      // El DTO ya define `images_to_update` como un array de números.
      // El cliente debe enviar un JSON donde este campo sea un array, ej: [1, 2]
      const imagesToUpdateIds = product.images_to_update || [];

      let filesIndex = 0;

      // 1. Actualizar imágenes existentes
      if (imagesToUpdateIds.length > 0) {
        const imageUpdatePromises = imagesToUpdateIds.map(async (imageId) => {
          if (files[filesIndex]) {
            const image = await transactionalEntityManager.findOne(ProductImage, { where: { id: imageId, id_product: id } });
            if (image) {
              const url = await storage(files[filesIndex], files[filesIndex].originalname);
              image.url = url;
              filesIndex++;
              return transactionalEntityManager.save(image);
            }
          }
        });
        await Promise.all(imageUpdatePromises);
      }

      // 2. Añadir nuevas imágenes con los archivos restantes
      if (filesIndex < files.length) {
        const newImagePromises = files.slice(filesIndex).map(async (file) => {
          const url = await storage(file, file.originalname);
          const newImage = this.productImagesRepository.create({
            id_product: id,
            url: url,
          });
          return transactionalEntityManager.save(newImage);
        });
        await Promise.all(newImagePromises);
      }

      return transactionalEntityManager.findOne(Product, { where: { id }, relations: ['images'] });
    });
  }

  async deleteProduct(id: number) {
    // Se podría envolver en transacción si hubiera lógica de eliminación de imágenes en la nube.
    const productFound = await this.productsRepository.findOneBy({ id: id });
    if (!productFound) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return this.productsRepository.delete(id);
  }
}
