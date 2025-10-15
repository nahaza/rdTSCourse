import { ItemToSell } from './i-item-to-sell';

export interface IDelivery {
    calculate(item: ItemToSell): number;
    getType(): string;
    deliver(item: ItemToSell): void;
}

export interface IElectronicDelivery extends IDelivery {
    getOnlineProvider(): string;
}

export interface IPhysicalDelivery extends IDelivery {
    getConsignmentNote(): string;
}

export interface IThirdPartyDelivery extends IPhysicalDelivery {
    getCompanyName(): string;
}
