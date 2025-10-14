import { IProduct } from '../../interfaces/index';
import { ItemToSell, ProductType } from '../../enums/index';

export class PhysicalProduct implements IProduct {
    public readonly type = ProductType.Physical;
    public readonly itemToSellType = ItemToSell.Product;
    public readonly warrantyPeriod = 12;
    public amount: number;

    public constructor(
        public id: number,
        public name: string,
        public price: number,
        public weight: number
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.weight = weight;
        this.amount = this.price * this.weight;
    }

    public getWarrantyPeriod(): number {
        return this.warrantyPeriod;
    }

    public getInfo(): string {
        return `Item: ${this.getType()} - ${this.name}, Price: ${this.price}, Weight: ${this.weight}kg, Warranty: ${this.warrantyPeriod}m`;
    }

    public getType(): string {
        return `${this.type} ${this.itemToSellType} ${this.getPhysicalSpecificInfo()}`;
    }

    private getPhysicalSpecificInfo(): string {
        return `StockSpecificId: ${Math.floor(Math.random() * 10000)}`;
    }
}
