import { GetOrderDTO } from './models/order.dto';

export class PetStoreService {
    public constructor(private baseUrl: string) {}

    public async getOrder(): Promise<GetOrderDTO> {
        const response = await fetch(`${this.baseUrl}/store/order/9`);
        const responseJson = await response.json();
        return responseJson;
    }
}
