import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ServiceDelivery } from '../src/implementations/delivery/index';
import { ItemToSell as ItemToSellEnum, ServiceType } from '../src/enums/index';
import { InstallationService } from '../src/implementations/itemsToSell/index';
import { ItemToSell } from '../src/interfaces/index';

describe('ServiceDelivery tests with isUrgent mocks', () => {
    let isUrgentMock: ReturnType<typeof vi.fn>;
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
        isUrgentMock = vi.fn();
        vi.spyOn(ServiceDelivery.prototype as unknown as { isUrgent: (item: ItemToSell) => boolean }, 'isUrgent').mockImplementation(() =>
            isUrgentMock()
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('ServiceDelivery.deliver calls console.log with correct message when mocked isUrgent is true', () => {
        const serviceDelivering = new ServiceDelivery();
        const urgentService = new InstallationService(5, 'Install Air Conditioner', 500, 3);

        isUrgentMock.mockReturnValue(true);
        serviceDelivering.deliver(urgentService as ItemToSell);

        expect(consoleSpy).toHaveBeenCalledWith('Urgently providing service: Install Air Conditioner to customer!');
    });

    it('ServiceDelivery.deliver calls console.log with correct message when mocked isUrgent is false', () => {
        const serviceDelivering = new ServiceDelivery();
        const normalService: ItemToSell = {
            id: 6,
            name: 'General Consultation',
            price: 200,
            get amount() {
                return 1;
            },
            itemToSellType: ItemToSellEnum.Service,
            type: ServiceType.Consultation,
            getInfo: () => '',
            getType: () => 'service'
        } as unknown as ItemToSell;

        isUrgentMock.mockReturnValue(false);
        serviceDelivering.deliver(normalService);

        expect(consoleSpy).toHaveBeenCalledWith('Providing service: General Consultation to customer.');
    });
});
