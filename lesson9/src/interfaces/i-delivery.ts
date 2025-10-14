import { ItemToSell } from './i-item-to-sell';

export interface IDelivery {
    calculate(item: ItemToSell): number;
    getType(): string;
}
