import { CourierDelivery } from './courier-delivery';
import { PhysicalProduct } from '../itemsToSell/index';
import { ItemToSell } from '../../interfaces/index';
import { DeliveryType, TransportType } from '../../enums/index';

export class BikeCourierDelivery extends CourierDelivery {
    private transport = TransportType.Bike;

    public calculate(item: ItemToSell): number {
        if ('weight' in item && (item as PhysicalProduct).weight > 5) {
            throw new Error('Bike courier can only deliver items up to 5kg');
        }
        return 30;
    }

    public getType(): string {
        return `${DeliveryType.Courier} (${this.getTransport()})`;
    }

    public deliver(item: ItemToSell): void {
        console.log(`Delivering ${item.name} to customer by bike courier ${this.getCourierName()}. Fast and eco-friendly!`);
    }

    public getConsignmentNote(): string {
        return `Bike courier note: BIKE-${Math.floor(Math.random() * 1000000)}`;
    }

    public getTransport(): TransportType {
        return this.transport;
    }
}
