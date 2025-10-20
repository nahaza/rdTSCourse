import { expect } from 'chai';
import { CourierDelivery } from '../../src/implementations/delivery/courier-delivery';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { DigitalProduct } from 'src/implementations/itemsToSell/digital-product';
import { DeliveryType } from '../../src/enums/index';

describe('CourierDelivery class tests', () => {
    it('CourierDelivery.calculate uses weight when available', () => {
        const courier = new CourierDelivery();
        const item = new PhysicalProduct(1, 'Box', 100, 2);
        const cost = courier.calculate(item);

        expect(cost).to.equal(50 + item.weight * 10);
    });

    it('CourierDelivery.calculate returns base cost when no weight', () => {
        const courier = new CourierDelivery();
        const item = new DigitalProduct(2, 'E-Book', 100);
        const cost = courier.calculate(item as DigitalProduct);

        expect(cost).to.equal(50);
    });

    it('CourierDelivery.getCourierName returns valid courier name', () => {
        const courier = new CourierDelivery();
        expect(courier.getCourierName()).to.match(/^Sonik\s(0|[1-9][0-9]{0,2})$/);
    });

    it('CourierDelivery.getType returns valid type', () => {
        const courier = new CourierDelivery();
        expect(courier.getType()).to.equal(`${DeliveryType.Courier}`);
    });

    it('CourierDelivery.getConsignmentNote returns a valid note', () => {
        const courier = new CourierDelivery();
        const note = courier.getConsignmentNote();

        expect(note).to.match(/^Courier note:\s(0|[1-9][0-9]{0,5})$/);
    });
});
