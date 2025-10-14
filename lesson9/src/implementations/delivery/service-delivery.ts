import { IService, IDelivery } from '../../interfaces/index';
import { DeliveryType, ServiceType } from '../../enums/index';

export class ServiceDelivery implements IDelivery {
    public calculate(service: IService): number {
        if (service.type === ServiceType.Installation) {
            return 100;
        }
        return 150;
    }
    public getType(): string {
        return DeliveryType.ServiceAgent;
    }
}
