import { IDelivery, ItemToSell } from './interfaces/index';
import { PhysicalProduct, DigitalProduct, InstallationService } from './implementations/itemsToSell/index';
import { ItemToSell as ItemType, DeliveryType, TransportType, ThirdPartyDeliveryCompany } from './enums/index';
import { DeliveryFactory } from './implementations/delivery/delivery-factory';

export class OrderService {
    public constructor(private delivery: IDelivery) {}

    public processOrder(item: ItemToSell): void {
        this.verifyDeliveryType(item, this.delivery);

        const deliveryCost = this.delivery.calculate(item);
        const totalAmount = (item.amount + deliveryCost).toFixed(2);

        this.deliverItem(item, this.delivery);

        console.log(`Finished Order: ${item.getInfo()} |  Delivery: ${this.delivery.getType()} | Total amount: ${totalAmount} uah.`);
    }

    private verifyDeliveryType(item: ItemToSell, delivery: IDelivery): void {
        if (
            (item.itemToSellType === ItemType.Product && delivery.getType() === DeliveryType.ServiceAgent) ||
            (item.itemToSellType === ItemType.Service && delivery.getType() !== DeliveryType.ServiceAgent)
        ) {
            throw new Error('Item type and delivery type do not match');
        }
    }

    private deliverItem(item: ItemToSell, delivery: IDelivery): void {
        delivery.deliver(item);
    }
}

export function handleOrder(item: ItemToSell, delivery: IDelivery): void {
    const orderService = new OrderService(delivery);

    orderService.processOrder(item);
}

const book = new PhysicalProduct(1, 'Book', 200, 1.2);
const ebook = new DigitalProduct(2, 'E-Book', 100);
const giftCertificate = new DigitalProduct(2, 'E-Certificate', 100);
const install = new InstallationService(3, 'Install TV', 300, 2);

handleOrder(book, DeliveryFactory.create(DeliveryType.Courier, { transport: TransportType.Bike }));
handleOrder(book, DeliveryFactory.create(DeliveryType.ThirdParty, { company: ThirdPartyDeliveryCompany.NovaPost }));
handleOrder(ebook, DeliveryFactory.create(DeliveryType.Electronic, { provider: 'Gmail' }));
handleOrder(giftCertificate, DeliveryFactory.create(DeliveryType.Courier, { transport: TransportType.Car }));
handleOrder(install, DeliveryFactory.create(DeliveryType.ServiceAgent));
