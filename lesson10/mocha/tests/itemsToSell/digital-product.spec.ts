import { expect } from 'chai';
import { DigitalProduct } from '../../src/implementations/itemsToSell/digital-product';
import { ItemToSell, ProductType } from 'src/enums';

describe('DigitalProduct class tests', () => {
    it('DigitalProduct.getWarrantyPeriod returns default and can be changed', () => {
        const digitalProduct = new DigitalProduct(1, 'Ebook', 50);
        expect(digitalProduct.getWarrantyPeriod()).to.equal(6);

        digitalProduct.setWarrantyPeriod(24);
        expect(digitalProduct.getWarrantyPeriod()).to.equal(24);
    });

    it('DigitalProduct.amount equals price', () => {
        const digitalProduct = new DigitalProduct(1, 'Ebook', 50);

        expect(digitalProduct.amount).to.equal(50);
    });

    it('DigitalProduct.getInfo contains type, name, price and warranty', () => {
        const name = 'Ebook';
        const price = 50;
        const warranty = 6;
        const digitalProduct = new DigitalProduct(1, name, price);
        const info = digitalProduct.getInfo();

        const pattern = `^Item: ${ProductType.Digital} ${ItemToSell.Product} (?:Software - ${name}|eBook - ${name}), Price: ${price}, Warranty: ${warranty}m$`;

        expect(info).to.match(new RegExp(pattern));
    });

    it('DigitalProduct.getType returns expected prefix and deterministic specific info when stubbing Math.random', () => {
        const original = Math.random;
        Math.random = () => 0.9;

        try {
            const digitalProduct = new DigitalProduct(1, 'Ebook', 50);
            expect(digitalProduct.getType()).to.match(/digital product eBook/i);
        } finally {
            Math.random = original;
        }
    });

    it('DigitalProduct.getType returns expected prefix and deterministic specific info when stubbing Math.random to other branch', () => {
        const original = Math.random;
        Math.random = () => 0.1;

        try {
            const digitalProduct = new DigitalProduct(1, 'Software', 150);
            expect(digitalProduct.getType()).to.match(/digital product Software/i);
        } finally {
            Math.random = original;
        }
    });
});
