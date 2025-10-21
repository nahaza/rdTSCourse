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

    public deliver(item: ItemToSell): void {
        if (this.isUrgent(item)) {
            console.log(`Urgently providing service: ${item.name} to customer!`);
        } else {
            console.log(`Providing service: ${item.name} to customer.`);
        }
    }

    private isUrgent(item: ItemToSell): boolean {
        return item.name.toLowerCase().includes('install');
    }
}
