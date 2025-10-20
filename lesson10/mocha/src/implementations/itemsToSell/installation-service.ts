import { IService } from '../../interfaces/index';
import { ItemToSell, ServiceType } from '../../enums/index';

export class InstallationService implements IService {
    public readonly type = ServiceType.Installation;
    public readonly itemToSellType = ItemToSell.Service;
    public isOnSite: boolean;

    public constructor(
        public id: number,
        public name: string,
        public price: number,
        public duration: number
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.duration = duration;
        this.isOnSite = true;
    }

    public get amount(): number {
        return this.price * this.duration;
    }

    public getInfo(): string {
        return `Item: ${this.getType()} - ${this.name}, Price: ${this.price}, Duration: ${this.duration}h`;
    }

    public getType(): string {
        return `${this.itemToSellType} ${this.type} ${this.isOnSite ? 'OnSite' : 'Remote'}`;
    }
}
