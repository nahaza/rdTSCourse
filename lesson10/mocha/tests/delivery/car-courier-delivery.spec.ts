import { expect } from 'chai';
import { CarCourierDelivery } from '../../src/implementations/delivery/car-courier-delivery';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { DigitalProduct } from 'src/implementations/itemsToSell/digital-product';
import { DeliveryType, TransportType } from '../../src/enums/index';

describe('CarCourierDelivery class tests', () => {
    it('CarCourierDelivery.calculate throws Error message for heavy items (>20kg)', () => {
        const car = new CarCourierDelivery();
        const item = new PhysicalProduct(1, 'Heavy box', 100, 21);

        expect(() => car.calculate(item)).to.throw('Car courier can only deliver items up to 20kg');
    });

    it('CarCourierDelivery.calculate returns 40 when traffic jam (random < 0.5)', () => {
        const car = new CarCourierDelivery();
        const item = new PhysicalProduct(1, 'Parcel', 100, 2);
        const originalRandom = Math.random;
        Math.random = () => 0.1;

        try {
            expect(car.calculate(item)).to.equal(40);
        } finally {
            Math.random = originalRandom;
        }
    });

    it('CarCourierDelivery.calculate returns 60 when no traffic jam (random >= 0.5)', () => {
        const car = new CarCourierDelivery();
        const item = new PhysicalProduct(1, 'Parcel', 100, 2);
        const originalRandom = Math.random;
        Math.random = () => 0.9;

        try {
            expect(car.calculate(item)).to.equal(60);
        } finally {
            Math.random = originalRandom;
        }
    });

    it('CarCourierDelivery.calculate works when no weight', () => {
        const car = new CarCourierDelivery();
        const item = new DigitalProduct(2, 'E-Book', 100);
        const cost = car.calculate(item as DigitalProduct);

        expect(cost).to.be.oneOf([40, 60]);
    });

    it('CarCourierDelivery.getCourierName returns valid courier name', () => {
        const car = new CarCourierDelivery();
        expect(car.getCourierName()).to.match(/^Sonik\s(0|[1-9][0-9]{0,2})$/);
    });

    it('CarCourierDelivery.getType returns valid type', () => {
        const car = new CarCourierDelivery();

        expect(car.getType()).to.equal(`${DeliveryType.Courier} (${TransportType.Car})`);
    });

    it('CarCourierDelivery.getConsignmentNote returns a valid note', () => {
        const car = new CarCourierDelivery();
        const note = car.getConsignmentNote();

        expect(note).to.match(/^Car courier note: CAR-(0|[1-9][0-9]{0,5})$/);
    });

    it('CarCourierDelivery.getTransport returns TransportType.Car', () => {
        const car = new CarCourierDelivery();

        expect(car.getTransport()).to.equal(TransportType.Car);
    });
});
