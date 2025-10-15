import { IElectronicDelivery, ItemToSell } from '../../interfaces/index';
import { DeliveryType, ProductType } from '../../enums/index';

export class EmailProviderDelivery implements IElectronicDelivery {
    private readonly provider: string;

    public constructor(provider: string) {
        this.provider = provider;
    }

    public calculate(item: ItemToSell): number {
        if ('type' in item && item.type === ProductType.Digital) {
            return 10;
        }
        return 15;
    }

    public getType(): string {
        return DeliveryType.Electronic;
    }

    public getOnlineProvider(): string {
        return this.provider;
    }

    public deliver(item: ItemToSell): void {
        console.log(`Delivering ${item.name} to customer via ${this.provider}.`);
    }
}
