import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { OrderService } from '../src/index';
import { InstallationService, PhysicalProduct } from '../src/implementations/itemsToSell';
import { IDelivery, ItemToSell } from '../src/interfaces/index';
import { DeliveryType } from '../src/enums/index';

describe('OrderService.processOrder tests with mocked internals', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('OrderService.processOrder with mocked verifyDeliveryType', () => {
        const delivery: IDelivery = {
            getType: () => DeliveryType.Courier,
            calculate: vi.fn(() => 0),
            deliver: vi.fn()
        };

        const item = new PhysicalProduct(1, 'Book', 200, 1.2);

        const mockDeliveryTypeVerifier = vi
            .spyOn(
                OrderService.prototype as unknown as { verifyDeliveryType: (item: ItemToSell, delivery: IDelivery) => void },
                'verifyDeliveryType'
            )
            .mockImplementation(() => undefined);

        const orderService = new OrderService(delivery);
        orderService.processOrder(item as unknown as ItemToSell);

        expect(mockDeliveryTypeVerifier).toHaveBeenCalledWith(item, delivery);
        expect(mockDeliveryTypeVerifier).toHaveBeenCalledTimes(1);
        expect(mockDeliveryTypeVerifier).toBeTruthy();
    });

    it('OrderService.processOrder with mocked delivery.calculate to compute total amount and logs it', () => {
        const mockedDeliveryCost = 50;

        const calculateMock = vi.fn(() => mockedDeliveryCost);
        const delivery: IDelivery = {
            getType: () => DeliveryType.ServiceAgent,
            calculate: calculateMock,
            deliver: vi.fn()
        };
        const item = new InstallationService(3, 'Install TV', 300, 2);
        const mockedTotalAmount = (item.amount + mockedDeliveryCost).toFixed(2);

        const orderService = new OrderService(delivery);
        orderService.processOrder(item as unknown as ItemToSell);

        expect(calculateMock).toHaveBeenCalledWith(item);
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining(`Total amount: ${mockedTotalAmount} uah.`));
    });

    it('OrderService.processOrder with mocked deliverItem', () => {
        const delivery: IDelivery = {
            getType: () => DeliveryType.Courier,
            calculate: vi.fn(() => 20),
            deliver: vi.fn()
        };

        const item = new PhysicalProduct(2, 'Notebook', 100, 0.5);

        const deliverItemSpy = vi
            .spyOn(OrderService.prototype as unknown as { deliverItem: (item: ItemToSell, delivery: IDelivery) => void }, 'deliverItem')
            .mockImplementation(() => undefined);

        const orderService = new OrderService(delivery);
        orderService.processOrder(item as unknown as ItemToSell);

        expect(deliverItemSpy).toHaveBeenCalledWith(item, delivery);
        expect(deliverItemSpy).toHaveBeenCalledTimes(1);
        expect(deliverItemSpy).toBeTruthy();
    });

    it('OrderService.processOrder uses mockReturnValue for delivery.calculate and calls deliverItem', () => {
        const mockedCalculate = 15;

        const delivery: IDelivery = {
            getType: () => DeliveryType.Courier,
            calculate: vi.fn().mockReturnValue(mockedCalculate),
            deliver: vi.fn()
        };

        const item = new PhysicalProduct(7, 'Sketchbook', 75, 0.3);
        const expectedTotal = (item.amount + mockedCalculate).toFixed(2);

        const deliverItemSpy = vi
            .spyOn(OrderService.prototype as unknown as { deliverItem: (item: ItemToSell, delivery: IDelivery) => void }, 'deliverItem')
            .mockImplementation(() => undefined);

        const orderService = new OrderService(delivery);
        orderService.processOrder(item as unknown as ItemToSell);

        expect(delivery.calculate).toHaveReturnedWith(mockedCalculate);
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining(`Total amount: ${expectedTotal} uah.`));
        expect(deliverItemSpy).toBeTruthy();
    });
});
