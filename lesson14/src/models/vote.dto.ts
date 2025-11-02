import { ImageBaseDto } from './image.dto';
import { MessageDto } from './message.dto';

export interface VoteRequestDto {
    image_id: string;
    sub_id: string;
    value: number;
}

export interface VoteDto {
    id?: number;
    image_id: string;
    sub_id: string;
    created_at?: string;
    value: number;
    country_code?: string;
    image?: ImageBaseDto;
}

export interface VoteResponseDto extends VoteDto {
    message: MessageDto;
}

export interface VoteIdResponseDto extends VoteDto {
    user_id: string;
}

export interface VotesResponseDto {
    votes: VoteDto[];
}
