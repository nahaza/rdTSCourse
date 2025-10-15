import { IDelivery, ItemToSell } from '../../interfaces/index';
import { DeliveryType, ServiceType, ItemToSell as ItemToSellEnum } from '../../enums/index';

export class ServiceDelivery implements IDelivery {
    public calculate(item: ItemToSell): number {
        if ('type' in item && item.itemToSellType === ItemToSellEnum.Service && item.type === ServiceType.Installation) {
            return 100;
        }
        if ('type' in item && item.itemToSellType === ItemToSellEnum.Service) {
            return 150;
        }
        throw new Error('ServiceDelivery can only be used with services');
    }
    public getType(): string {
        return DeliveryType.ServiceAgent;
    }
}
