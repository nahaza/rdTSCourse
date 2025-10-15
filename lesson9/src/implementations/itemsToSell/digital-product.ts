import { IProduct } from '../../interfaces/index';
import { ItemToSell, ProductType } from '../../enums/index';

export class DigitalProduct implements IProduct {
    public readonly type = ProductType.Digital;
    public readonly itemToSellType = ItemToSell.Product;
    private _warrantyPeriod = 6;

    public constructor(
        public id: number,
        public name: string,
        public price: number
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    public getWarrantyPeriod(): number {
        return this._warrantyPeriod;
    }

    public setWarrantyPeriod(months: number): void {
        this._warrantyPeriod = months;
    }

    public get amount(): number {
        return this.price;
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
