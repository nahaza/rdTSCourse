import { describe, it, expect, vi, afterEach } from 'vitest';
import { handleOrder, OrderService } from '../src/index';
import { PhysicalProduct } from '../src/implementations/itemsToSell';
import { IDelivery } from '../src/interfaces/index';
import { DeliveryType, ItemToSell } from '../src/enums/index';

describe('HandleOrder test with mocked processOrder', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('HandleOrder calls OrderService.processOrder with provided item and delivery', () => {
        const processSpy = vi
            .spyOn(OrderService.prototype as unknown as { processOrder: (item: ItemToSell) => void }, 'processOrder')
            .mockImplementation(() => undefined);

        const delivery: IDelivery = {
            getType: () => DeliveryType.Courier,
            calculate: vi.fn(() => 0),
            deliver: vi.fn()
        };

        const item = new PhysicalProduct(10, 'Notebook', 120, 0.6);

        handleOrder(item as PhysicalProduct, delivery);

        expect(processSpy).toHaveBeenCalledWith(item);
        expect(processSpy).toHaveBeenCalledTimes(1);
        expect(processSpy).toBeTruthy();
    });
});
