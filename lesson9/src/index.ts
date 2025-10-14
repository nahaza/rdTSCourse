import { IDelivery, ItemToSell } from './interfaces/index';
import { PhysicalProduct, DigitalProduct, InstallationService } from './implementations/itemsToSell/index';
import { EmailDelivery, ServiceDelivery, CourierDelivery } from './implementations/delivery/index';
import { ItemToSell as ItemType, DeliveryType } from './enums/index';

class OrderService {
    public constructor(private delivery: IDelivery) {}
    public processOrder(item: ItemToSell): void {
        this.verifyDeliveryType(item, this.delivery);

        const deliveryCost = this.delivery.calculate(item);
        const totalAmount = (item.amount + deliveryCost).toFixed(2);

        console.log(`Order: ${item.getInfo()} |  Delivery: ${this.delivery.getType()} | Total amount: ${totalAmount} uah`);
    }

    private verifyDeliveryType(item: ItemToSell, delivery: IDelivery): void {
        if (
            (item.itemToSellType === ItemType.Product && delivery.getType() === DeliveryType.ServiceAgent) ||
            (item.itemToSellType === ItemType.Service && delivery.getType() !== DeliveryType.ServiceAgent)
        ) {
            throw new Error('Item type and delivery type do not match');
        }
    }
}

function handleOrder(item: ItemToSell, delivery: IDelivery): void {
    const orderService = new OrderService(delivery);

    orderService.processOrder(item);
}

const book = new PhysicalProduct(1, 'Book', 200, 1.2);
const ebook = new DigitalProduct(2, 'E-Book', 100);
const install = new InstallationService(3, 'Install TV', 300, 2);

handleOrder(book, new CourierDelivery());
handleOrder(ebook, new EmailDelivery());
handleOrder(install, new ServiceDelivery());
