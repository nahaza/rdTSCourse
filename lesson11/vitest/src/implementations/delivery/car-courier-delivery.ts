import { CourierDelivery } from './courier-delivery';
import { ItemToSell } from '../../interfaces/index';
import { PhysicalProduct } from '../itemsToSell/index';
import { DeliveryType, TransportType } from '../../enums/index';

export class CarCourierDelivery extends CourierDelivery {
    private transport = TransportType.Car;

    public calculate(item: ItemToSell): number {
        if ('weight' in item && (item as PhysicalProduct).weight > 20) {
            throw new Error('Car courier can only deliver items up to 20kg');
        }
        return this.isTrafficJam() ? 40 : 60;
    }

    public getType(): string {
        return `${DeliveryType.Courier} (${this.getTransport()})`;
    }

    private isTrafficJam(): boolean {
        return Math.random() < 0.5;
    }

    public deliver(item: ItemToSell): void {
        if (!this.isTrafficJam()) {
            console.log(`Delivering ${item.name} to customer by car courier ${this.getCourierName()}. No traffic jam today!`);
        } else {
            console.log(
                `Delivering ${item.name} to customer by car courier ${this.getCourierName()}. It takes a bit longer due to traffic.`
            );
        }
    }

    public getConsignmentNote(): string {
        return `Car courier note: CAR-${Math.floor(Math.random() * 1000000)}`;
    }

    public getTransport(): TransportType {
        return this.transport;
    }
}
