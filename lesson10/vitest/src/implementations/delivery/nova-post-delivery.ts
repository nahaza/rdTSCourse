import { ItemToSell, IThirdPartyDelivery } from '../../interfaces/index';
import { DeliveryType, ThirdPartyDeliveryCompany } from '../../enums/index';

export class NovaPostDelivery implements IThirdPartyDelivery {
    private companyName = ThirdPartyDeliveryCompany.NovaPost;

    public calculate(item: ItemToSell): number {
        let base = 60;

        if (item.price > 1000) {
            base += Math.floor(item.price / 100) * 5;
        }
        return base;
    }

    public getType(): string {
        return DeliveryType.ThirdParty;
    }

    public getCompanyName(): string {
        return this.companyName;
    }

    public deliver(item: ItemToSell): void {
        console.log(`Delivering ${item.name} to customer by ${this.companyName}`);
    }

    public getConsignmentNote(): string {
        return `${this.companyName} note: NOVA-${Math.floor(Math.random() * 1000000)}`;
    }
}
