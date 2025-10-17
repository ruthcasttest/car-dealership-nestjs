import { Car } from "src/cars/interfaces/car.interface";
import { v4 as uuid } from 'uuid';

export const CAR_SEED: Car[] = [
    {
        id: uuid(),
        brand: 'Toyota',
        model: 'Yaris',
    },
    {
        id: uuid(),
        brand: 'Fiat',
        model: 'Uno',
    },
    {
        id: uuid(),
        brand: 'Hyundai',
        model: 'Accent',
    }
];