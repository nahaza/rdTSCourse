import { ImageDto, ImageGetRequest } from 'src/models/image.dto';
import { BaseApi } from './base.api';
import { APIResponse } from '@playwright/test';

export class Images extends BaseApi {
    public async searchImage(data: ImageGetRequest): Promise<[APIResponse, ImageDto[]]> {
        const params: Record<string, string | number> = {};
        if (data.limit !== undefined) {
            params.limit = data.limit;
        }
        const response = await this.request.get('/v1/images/search', { params });
        const images: ImageDto[] = await response.json();

        return [response, images];
    }
}
