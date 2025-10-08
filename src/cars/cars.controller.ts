import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto} from './dto';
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
    getCarById( @Param('id', new ParseUUIDPipe( { version: '4' } )) id : string) {

        return this.carService.findOneById( id )
    }

    @Post()
    createCar( @Body() createCartDto: CreateCarDto ) {

        return this.carService.create( createCartDto )
    }

    @Patch(':id')
    updateCar( 
        @Param('id', new ParseUUIDPipe( { version: '4' } )) id: string, 
        @Body() updateCarDto: UpdateCarDto 
    ) {
        return this.carService.update(id, updateCarDto);
    }

    @Delete(':id')
    deleteCar( 
        @Param('id', new ParseUUIDPipe( { version: '4' } )) id: string ) 
    {
        return this.carService.delete(id);
    }
}
