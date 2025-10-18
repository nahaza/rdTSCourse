import { PhysicalProduct } from '../itemsToSell/index';
import { IPhysicalDelivery, ItemToSell } from '../../interfaces/index';
import { DeliveryType } from '../../enums/index';

export class CourierDelivery implements IPhysicalDelivery {
    public getCourierName(): string {
        return `Sonik ${Math.floor(Math.random() * 1000)}`;
    }

    public calculate(item: ItemToSell): number {
        if ('weight' in item) {
            return 50 + (item as PhysicalProduct).weight * 10;
        }
        return 50;
    }

    public getType(): string {
        return DeliveryType.Courier;
    }

    public deliver(item: ItemToSell): void {
        console.log(`Delivering ${item.name} to customer by courier: ${this.getCourierName()}.`);
    }

    public getConsignmentNote(): string {
        return `Courier note: ${Math.floor(Math.random() * 1000000)}`;
    }
}
