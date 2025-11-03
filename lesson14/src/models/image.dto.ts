import { BreedDto } from './breeds.dto';
import { CategoryDto } from './category.dto';

export interface ImageBaseDto {
    id: string;
    url: string;
}

export interface ImageDto extends ImageBaseDto {
    breeds: BreedDto[] | [];
    categories?: CategoryDto[];
    width: number;
    height: number;
}

export interface ImageGetRequest {
    limit?: number;
}
