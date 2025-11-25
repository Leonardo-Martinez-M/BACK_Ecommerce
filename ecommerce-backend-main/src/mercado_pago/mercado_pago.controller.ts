import { Controller, UseGuards, Put, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator, Param, Body, ParseIntPipe, Post, Get, Delete, UploadedFiles } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { MercadoPagoService } from './mercado_pago.service';
import { CardTokenBody } from '../mercado_pago/models/card_token_body';
import { PaymentBody } from './models/payment_body';


@ApiTags('MercadoPago')
@Controller('mercadopago')
export class MercadoPagoController {

    constructor(private mercadoPagoService: MercadoPagoService) { }

    // @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
    // @UseGuards(JwtAuthGuard, JwtRolesGuard)
    // @ApiBearerAuth()


    // @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
    // @UseGuards(JwtAuthGuard, JwtRolesGuard)
    // @ApiBearerAuth()
    @ApiOperation({ summary: 'Get installment options' })
    @ApiResponse({ status: 200, description: 'Installments options' })
    @Get('installments/:first_six_digits/:amount')
    getInstallments(
        @Param('first_six_digits') firstSixDigits: number,
        @Param('amount') amount: number
    ) {
        console.log('firstSixDigits', firstSixDigits);
        console.log('amount', amount);

        return this.mercadoPagoService.getInstallments(firstSixDigits, amount);
    }

    // @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
    // @UseGuards(JwtAuthGuard, JwtRolesGuard)
    // @ApiBearerAuth()
    @ApiOperation({ summary: 'Create card token' })
    @ApiResponse({ status: 200, description: 'Card token created' })
    @ApiBody({ type: CardTokenBody })
    @Post('card_token')
    createCardToken(@Body() cardTokenBody: CardTokenBody) {
        return this.mercadoPagoService.createCardToken(cardTokenBody);
    }

    // @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
    // @UseGuards(JwtAuthGuard, JwtRolesGuard)
    // @ApiBearerAuth()
    @ApiOperation({ summary: 'Create payment' })
    @ApiResponse({ status: 200, description: 'Payment created' })
    @ApiBody({ type: PaymentBody })
    @Post('payments')
    createPayment(@Body() paymentBody: PaymentBody) {
        return this.mercadoPagoService.createPayment(paymentBody);
    }

}
