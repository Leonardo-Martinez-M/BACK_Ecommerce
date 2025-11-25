import {
  Controller,
  UseGuards,
  Put,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
  Param,
  Body,
  ParseIntPipe,
  Post,
  Get,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { CategoriesService } from './categories.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private CategoriesService: CategoriesService) { }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear una categoria con imagen' })
  @ApiResponse({ status: 201, description: 'Categoria creada.' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('image'))
  @Post()
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        description: { type: 'string' },
        image: { type: 'string', format: 'binary' },
      },
    },
  })
  async createCategoryWithImage(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }),
          new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body() category: CreateCategoryDto,
  ) {
    return this.CategoriesService.create(file, category);
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.CLIENT, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener todos las categorias,' })
  @ApiResponse({ status: 200, description: 'Lista de categorias.' })
  @Get()
  async getAllCategories() {
    return this.CategoriesService.getAllCategories();
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.CLIENT, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener una categoría por id.' })
  @ApiResponse({ status: 200, description: 'Categoría encontrada.' })
  @Get(':id')
  async getCategoriesById(@Param('id', ParseIntPipe) id: number) {
    return this.CategoriesService.getCategoryById(id);
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar categoría.' })
  @ApiResponse({ status: 200, description: 'Categoría actualizada.' })
  @Put(':id')
  async updateCategoryNotImage(
    @Param('id', ParseIntPipe) id: number,
    @Body() category: UpdateCategoryDto,
  ) {
    return this.CategoriesService.updateCategoryNotImage(id, category);
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update category image and data' })
  @ApiResponse({ status: 200, description: 'Category updated' })
  @ApiConsumes('multipart/form-data')
  @Put('upload/:id') // http:localhost:3000/categories -> PUT
  @UseInterceptors(FileInterceptor('image'))
  async updateWithImage(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }),
          new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Param('id', ParseIntPipe) id: number,
    @Body() category: UpdateCategoryDto,
  ) {
    return this.CategoriesService.updateCategoryWithImage(file, id, category);
  }

  @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar categoría' })
  @ApiResponse({ status: 200, description: 'Categoría eliminada.' })
  async deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.CategoriesService.deleteCategory(id);
  }
}
