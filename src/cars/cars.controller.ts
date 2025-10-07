import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';

@Controller('cars')
export class CarsController {

    constructor(
        private readonly carService: CarsService
    ){}

    @Get()
    getAllCars() {
        return this.carService.findAll();
    }

    @Get(':id')
    getCarById( @Param('id', ParseIntPipe) id : string) {
        return this.carService.findOneById( +id )
    }

    @Post()
    createCar( @Body() body: any ) {
        return {
            ok: true,
            method: 'POST',
            data: body
        }
    }

    @Patch(':id')
    updateCar( 
        @Param('id', ParseIntPipe) id: number, 
        @Body() body: any 
    ) {
        return {
            ok: true,
            method: 'PATCH',
            data: body,
            id
        }
    }

    @Delete(':id')
    deleteCar( @Param('id', ParseIntPipe) id: number ) {
        return {
            ok: true,
            method: 'DELETE',
            id
        }
    }
}
