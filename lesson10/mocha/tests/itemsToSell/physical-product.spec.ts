import { expect } from 'chai';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { ItemToSell, ProductType } from 'src/enums';

describe('PhysicalProduct class tests', () => {
    it('PhysicalProduct.getWarrantyPeriod returns default and can be changed', () => {
        const physicalProduct = new PhysicalProduct(1, 'Box', 100, 2);
        expect(physicalProduct.getWarrantyPeriod()).to.equal(12);

        physicalProduct.setWarrantyPeriod(18);
        expect(physicalProduct.getWarrantyPeriod()).to.equal(18);
    });

    it('PhysicalProduct.amount is price * weight', () => {
        const weight = 2;
        const price = 100;
        const physicalProduct = new PhysicalProduct(1, 'Box', price, weight);

        expect(physicalProduct.amount).to.equal(weight * price);
    });

    it('PhysicalProduct.getInfo contains weight and warranty', () => {
        const weight = 2;
        const price = 100;
        const name = 'Box';
        const physicalProduct = new PhysicalProduct(1, name, price, weight);
        const info = physicalProduct.getInfo();

        const pattern = `^Item: ${ProductType.Physical} ${ItemToSell.Product} StockSpecificId: (0|[1-9][0-9]{0,3}) - ${name}, Price: ${price}, Weight: ${weight}kg, Warranty: 12m$`;

        expect(info).to.match(new RegExp(pattern));
    });

    it('PhysicalProduct.getType returns valid type information', () => {
        const physicalProduct = new PhysicalProduct(1, 'Box', 100, 2);
        const pattern = `^${ProductType.Physical} ${ItemToSell.Product} StockSpecificId: (0|[1-9][0-9]{0,3})`;

        expect(physicalProduct.getType()).to.match(new RegExp(pattern));
    });
});
