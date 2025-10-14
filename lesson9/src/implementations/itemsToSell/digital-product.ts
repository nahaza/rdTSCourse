import { IProduct } from '../../interfaces/index';
import { ItemToSell, ProductType } from '../../enums/index';

export class DigitalProduct implements IProduct {
    public readonly type = ProductType.Digital;
    public readonly itemToSellType = ItemToSell.Product;
    public readonly warrantyPeriod = 6;
    public amount: number;

    public constructor(
        public id: number,
        public name: string,
        public price: number
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.amount = this.price;
    }

    public getWarrantyPeriod(): number {
        return this.warrantyPeriod;
    }

    public getInfo(): string {
        return `Item: ${this.getType()} - ${this.name}, Price: ${this.price}, Warranty: ${this.getWarrantyPeriod()}m`;
    }

    public getType(): string {
        return `${this.type} ${this.itemToSellType} ${this.getDigitalSpecificInfo()}`;
    }

    private getDigitalSpecificInfo(): string {
        return Math.random() > 0.5 ? 'eBook' : 'Software';
    }
}
