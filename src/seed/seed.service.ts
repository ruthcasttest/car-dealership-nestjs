import { Injectable } from '@nestjs/common';
import { CAR_SEED } from './data/car.seed';
import { BRAND_SEED } from './data/brand.seed';
import { CarsService } from '../cars/cars.service';
import { BrandsService } from 'src/brands/brands.service';

@Injectable()
export class SeedService {

  constructor(
    private readonly _carService: CarsService,
    private  readonly _brandService: BrandsService
  ) {}

  populateDB() {

    this._carService.fillCarWithSeedData(CAR_SEED);
    this._brandService.fillBrandWithSeedData(BRAND_SEED);

    return 'seed execute';
  }
}
