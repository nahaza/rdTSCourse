import { ImageBaseDto, VoteResponseDto, FavouriteResponseDto, FavouriteIdResponseDto } from '../models/index';
import { expect } from '@playwright/test';
import { MessageEnum } from 'src/models';

export class ResponseValidator {
    public verifyImage(response: ImageBaseDto, imageId: string, imageUrl: string): void {
        expect(response.id).toEqual(imageId);
        expect(response.url).toEqual(imageUrl);
    }

    public verifySuccessMessageAndId(response: VoteResponseDto | FavouriteResponseDto, message = MessageEnum.SUCCESS): void {
        expect(response.message).toEqual(message);
        expect(response.id).toBeDefined();
        expect(typeof response.id).toBe('number');
    }

    public verifyVote(response: VoteResponseDto, imageId: string, subId: string, value: number, countryCode: string): void {
        expect(response.image_id).toEqual(imageId);
        expect(response.sub_id).toEqual(subId);
        expect(response.value).toEqual(value);
        expect(response.country_code).toEqual(countryCode);
    }

    public verifyFavourite(response: FavouriteIdResponseDto, imageId: string, subId: string): void {
        expect(typeof response.user_id).toBe('string');
        expect(response.image_id).toEqual(imageId);
        expect(response.sub_id).toEqual(subId);
        expect(response.created_at).toBeDefined();
        expect(response.image).toBeDefined();
    }
}
