import { expect } from 'chai';
import { BikeCourierDelivery } from '../../src/implementations/delivery/bike-courier-delivery';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { DeliveryType, TransportType } from '../../src/enums/index';

describe('BikeCourierDelivery class tests', () => {
    it('BikeCourierDelivery.calculate throws Error message for heavy items (>5kg)', () => {
        const bike = new BikeCourierDelivery();
        const item = new PhysicalProduct(1, 'Heavy box', 100, 6);

        expect(() => bike.calculate(item)).to.throw('Bike courier can only deliver items up to 5kg');
    });

    it('BikeCourierDelivery.calculate returns 30 for light items', () => {
        const bike = new BikeCourierDelivery();
        const item = new PhysicalProduct(1, 'Light parcel', 50, 3);

        expect(bike.calculate(item)).to.equal(30);
    });

    it('BikeCourierDelivery.getCourierName returns valid courier name', () => {
        const bike = new BikeCourierDelivery();

        expect(bike.getCourierName()).to.match(/^Sonik\s(0|[1-9][0-9]{0,2})$/);
    });

    it('BikeCourierDelivery.getType returns valid type', () => {
        const bike = new BikeCourierDelivery();
        expect(bike.getType()).to.equal(`${DeliveryType.Courier} (${TransportType.Bike})`);
    });

    it('BikeCourierDelivery.getConsignmentNote returns a valid note', () => {
        const bike = new BikeCourierDelivery();
        const note = bike.getConsignmentNote();

        expect(note).to.match(/^Bike courier note: BIKE-(0|[1-9][0-9]{0,5})$/);
    });

    it('BikeCourierDelivery.getTransport returns TransportType.Bike', () => {
        const bike = new BikeCourierDelivery();

        expect(bike.getTransport()).to.equal(TransportType.Bike);
    });
});
