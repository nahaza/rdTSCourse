import { IProduct } from '../../interfaces/index';
import { ItemToSell, ProductType } from '../../enums/index';

export class PhysicalProduct implements IProduct {
    public readonly type = ProductType.Physical;
    public readonly itemToSellType = ItemToSell.Product;
    private _warrantyPeriod = 12;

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
    }

    public getWarrantyPeriod(): number {
        return this._warrantyPeriod;
    }

    public setWarrantyPeriod(months: number): void {
        this._warrantyPeriod = months;
    }

    public get amount(): number {
        return this.price * this.weight;
    }

    public getInfo(): string {
        return `Item: ${this.getType()} - ${this.name}, Price: ${this.price}, Weight: ${this.weight}kg, Warranty: ${this.getWarrantyPeriod()}m`;
    }

    public getType(): string {
        return `${this.type} ${this.itemToSellType} ${this.getPhysicalSpecificInfo()}`;
    }

    private getPhysicalSpecificInfo(): string {
        return `StockSpecificId: ${Math.floor(Math.random() * 10000)}`;
    }
}
