import { Controller, UseGuards, Put, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator, Param, Body, ParseIntPipe, Post, Get, Delete, UploadedFiles, Query, DefaultValuePipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Pagination } from 'nestjs-typeorm-paginate';
import { Product } from './product.entity';
import { API } from 'src/config/config';

@ApiTags('Products')
@Controller('products')
export class ProductsController {

    constructor(private productsService: ProductsService) {}

    @HasRoles(JwtRole.ADMIN, JwtRole.CLIENT)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get all products' })
    @ApiResponse({ status: 200, description: 'List of products' })
    @Get() // http:localhost:3000/products -> GET
    async getAllProducts() {
        return this.productsService.getAllProducts();
    }

    @HasRoles(JwtRole.ADMIN, JwtRole.CLIENT, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get paginated products' })
    @ApiResponse({ status: 200, description: 'Paginated products' })
    @Get('pagination') // http:localhost:3000/products/pagination -> GET
    async pagination(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number = 1,
        @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number = 5,
    ): Promise<Pagination<Product>> {
        return this.productsService.paginate({
            page,
            limit,
            route: `http://${API}:3000/products/pagination`
        });
    }

    @HasRoles(JwtRole.ADMIN, JwtRole.CLIENT, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get products by category' })
    @ApiResponse({ status: 200, description: 'Products in category' })
    @Get('category/:id_category') // http:localhost:3000/products/category/:id_category -> GET
    async getProductsByCategory(@Param('id_category', ParseIntPipe) id_category: number) {
        return this.productsService.getProductsByCategory(id_category);
    }

    @HasRoles(JwtRole.ADMIN, JwtRole.CLIENT, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get a product by id' })
    @ApiResponse({ status: 200, description: 'Product found' })
    @Get(':id')
    async getProductById(@Param('id', ParseIntPipe) id: number) {
        return this.productsService.getProductById(id);
    }
    
    @HasRoles(JwtRole.ADMIN, JwtRole.CLIENT, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Search products by name' })
    @ApiResponse({ status: 200, description: 'Matching products' })
    @Get('search/:name') // http:localhost:3000/products/search/:name -> GET
    async getProductsByName(@Param('name') name: string) {
        return this.productsService.getProductsByName(name);
    }

    @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create product with images' })
    @ApiResponse({ status: 201, description: 'Product created' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        description: 'Product data and images. The `product` field must be a JSON string.',
        schema: {
            type: 'object',
            properties: {
                'files[]': {
                    type: 'array',
                    items: { type: 'string', format: 'binary' },
                    description: 'Array of image files (up to 5).',
                },
                product: {
                    type: 'string',
                    description: 'A JSON string representing the CreateProductDto.'
                }
            }
        }
    })
    @Post() // http:localhost:3000/products -> POST
    @UseInterceptors(FilesInterceptor('files[]', 5))
    async create(
        @UploadedFiles(
            new ParseFilePipe({
                validators: [
                  new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }),
                  new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
                ],
              }),
        ) files: Array<Express.Multer.File>,
        @Body('product') productString: string
    ) {
        const product: CreateProductDto = JSON.parse(productString);
        // Se llama al nuevo método 'create' del servicio.
        return this.productsService.create(files, product);
    }
    
    @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Update product data and/or images' })
    @ApiResponse({ status: 200, description: 'Product updated' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        description: 'Product data and optional images for update. The `product` field must be a JSON string.',
        schema: {
            type: 'object',
            properties: {
                'files[]': {
                    type: 'array',
                    items: { type: 'string', format: 'binary' },
                    description: 'Array of new image files. Can be empty.',
                },
                product: {
                    type: 'string',
                    description: 'A JSON string representing the UpdateProductDto. Include `images_to_update` with comma-separated IDs of images to replace.'
                }
            }
        }
    })
    @Put(':id') // Se unifica la ruta de actualización.
    @UseInterceptors(FilesInterceptor('files[]', 5))
    update(
        // ParseFilePipe se configura para hacer los archivos opcionales.
        @UploadedFiles(
            new ParseFilePipe({
                validators: [
                  new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }),
                  new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
                ],
                fileIsRequired: false
              }),
        ) files: Array<Express.Multer.File>,
        @Param('id', ParseIntPipe) id: number,
        @Body('product') productString: string
    ) {
        const product: UpdateProductDto = JSON.parse(productString);
        // Se llama al método unificado 'update' del servicio.
        return this.productsService.update(files, id, product);
    }
    
    @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
    @UseGuards(JwtAuthGuard, JwtRolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Delete a product' })
    @ApiResponse({ status: 200, description: 'Product deleted' })
    @Delete(':id') 
    async deleteProduct(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.productsService.deleteProduct(id);
    }

}
