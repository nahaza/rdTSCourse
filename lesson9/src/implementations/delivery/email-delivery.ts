import { IDelivery, ItemToSell } from '../../interfaces/index';
import { DeliveryType, ProductType } from '../../enums/index';

export class EmailDelivery implements IDelivery {
    public calculate(item: ItemToSell): number {
        if ('type' in item && item.type === ProductType.Digital) {
            return 10;
        }
        return 15;
    }
    public getType(): string {
        return DeliveryType.Email;
    }
}
