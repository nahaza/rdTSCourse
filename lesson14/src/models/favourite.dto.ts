import { ImageBaseDto } from './image.dto';
import { MessageDto } from './message.dto';

export interface FavouriteRequestDto {
    image_id: string;
    sub_id: string;
}

export interface FavouriteDto {
    id?: number;
    image_id: string;
    sub_id: string;
    created_at?: string;
    image?: ImageBaseDto;
}

export interface FavouriteResponseDto {
    message: MessageDto;
    id: number;
}

export interface FavouriteIdResponseDto extends FavouriteDto {
    user_id: string;
}

export interface FavouritesResponseDto {
    favourites: FavouriteIdResponseDto[];
}
