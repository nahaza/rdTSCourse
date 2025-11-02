import { FavouriteRequestDto, FavouriteResponseDto, FavouriteIdResponseDto } from 'src/models/index';
import { BaseApi } from './base.api';
import { APIResponse } from '@playwright/test';

export class FavouriteApi extends BaseApi {
    public async favouriteImage(data: FavouriteRequestDto): Promise<[APIResponse, FavouriteResponseDto]> {
        const response = await this.request.post('/v1/favourites', {
            data: {
                image_id: data.image_id,
                sub_id: data.sub_id
            }
        });
        const favouriteResponse: FavouriteResponseDto = await response.json();

        return [response, favouriteResponse];
    }

    public async getFavouriteByFavouriteId(favouriteId: string): Promise<[APIResponse, FavouriteIdResponseDto]> {
        const response = await this.request.get(`/v1/favourites/${favouriteId}`);
        const favouriteResponse: FavouriteIdResponseDto = await response.json();

        return [response, favouriteResponse];
    }

    public async getFavouritesBySubId(subId: string): Promise<[APIResponse, FavouriteIdResponseDto[]]> {
        const response = await this.request.get('/v1/favourites', {
            params: {
                sub_id: subId
            }
        });
        const favouriteResponse: FavouriteIdResponseDto[] = await response.json();

        return [response, favouriteResponse];
    }

    public async deleteFavouriteImage(favourite_id: number): Promise<APIResponse> {
        if (!favourite_id) {
            throw new Error('Favourite ID is required to delete a favourite.');
        }
        const response = await this.request.delete(`/v1/favourites/${favourite_id}`);
        return response;
    }
}
