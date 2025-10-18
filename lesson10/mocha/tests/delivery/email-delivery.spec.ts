import { expect } from 'chai';
import { EmailProviderDelivery } from '../../src/implementations/delivery/email-delivery';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { DigitalProduct } from '../../src/implementations/itemsToSell/digital-product';
import { DeliveryType } from '../../src/enums/index';

describe('EmailProviderDelivery class tests', () => {
    it('EmailProviderDelivery.calculate returns 10 for digital product type', () => {
        const email = new EmailProviderDelivery('Gmail');
        const digital = new DigitalProduct(1, 'Ebook', 50);

        expect(email.calculate(digital)).to.equal(10);
    });

    it('EmailProviderDelivery.calculate returns 15 for non-digital', () => {
        const email = new EmailProviderDelivery('Gmail');
        const item = new PhysicalProduct(1, 'Book', 200, 1);

        expect(email.calculate(item)).to.equal(15);
    });

    it('EmailProviderDelivery.getType returns valid type', () => {
        const email = new EmailProviderDelivery('Gmail');

        expect(email.getType()).to.equal(DeliveryType.Electronic);
    });

    it('EmailProviderDelivery.getOnlineProvider returns provider name', () => {
        const email = new EmailProviderDelivery('Gmail');

        expect(email.getOnlineProvider()).to.equal('Gmail');
    });
});
