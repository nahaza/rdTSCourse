import { ImageDto, ImageGetRequest } from 'src/models/image.dto';
import { BaseApi } from './base.api';
import { APIResponse } from '@playwright/test';

export class Images extends BaseApi {
    public async searchImage(params: ImageGetRequest): Promise<[APIResponse, ImageDto[]]> {
        const response = await this.request.get('/v1/images/search', { params: { ...params } });
        const images: ImageDto[] = await response.json();

        return [response, images];
    }
}
