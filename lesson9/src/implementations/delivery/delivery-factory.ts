import { IDelivery } from '../../interfaces/index';
import { DeliveryType, TransportType, ThirdPartyDeliveryCompany } from '../../enums/index';
import { BikeCourierDelivery, CarCourierDelivery, EmailProviderDelivery, ServiceDelivery, NovaPostDelivery } from './index';

export class DeliveryFactory {
    public static create(type: DeliveryType | string, options?: unknown): IDelivery {
        switch (type) {
            case DeliveryType.Courier:
                if ((options as { transport?: TransportType })?.transport === TransportType.Bike) {
                    return new BikeCourierDelivery();
                }
                if ((options as { transport?: TransportType })?.transport === TransportType.Car) {
                    return new CarCourierDelivery();
                }
                break;
            case DeliveryType.Electronic:
                return new EmailProviderDelivery((options as { provider?: string })?.provider || 'Chat');
            case DeliveryType.ServiceAgent:
                return new ServiceDelivery();
            case DeliveryType.ThirdParty:
                if ((options as { company?: ThirdPartyDeliveryCompany })?.company === ThirdPartyDeliveryCompany.NovaPost) {
                    return new NovaPostDelivery();
                } else throw new Error('Unknown third-party delivery company');
            default:
                throw new Error('Unknown delivery type');
        }
        throw new Error('Invalid options for the selected delivery type');
    }
}
