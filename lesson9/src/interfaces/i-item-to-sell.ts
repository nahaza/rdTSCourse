import { ItemToSell as ItemType, ProductType, ServiceType } from '../enums/index';

export interface ItemToSell {
    id: number;
    name: string;
    price: number;
    amount: number;
    itemToSellType: string;
    getInfo(): string;
    getType(): string;
}

export interface IProduct extends ItemToSell {
    itemToSellType: ItemType.Product;
    type: ProductType;
    warrantyPeriod: number;
    getWarrantyPeriod(): number;
}

export interface IService extends ItemToSell {
    itemToSellType: ItemType.Service;
    type: ServiceType;
    duration: number;
    isOnSite: boolean;
}
