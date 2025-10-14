import { PhysicalProduct } from '../itemsToSell/index';
import { IDelivery, ItemToSell } from '../../interfaces/index';
import { DeliveryType } from '../../enums/index';

export class CourierDelivery implements IDelivery {
    public calculate(item: ItemToSell): number {
        if ('weight' in item) {
            return 50 + (item as PhysicalProduct).weight * 10;
        }
        return 50;
    }
    public getType(): string {
        return DeliveryType.Courier;
    }
}
