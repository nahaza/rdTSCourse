import { APIRequestContext } from '@playwright/test';
import { Images } from './image.api';
import { Votes } from './vote.api';
import { FavouriteApi } from './favourite.api';
import { ResponseValidator } from '../validators/response-validator';

export class ApiClient {
    public images: Images;
    public vote: Votes;
    public favourite: FavouriteApi;
    public validator: ResponseValidator;

    public constructor(request: APIRequestContext) {
        this.images = new Images(request);
        this.vote = new Votes(request);
        this.favourite = new FavouriteApi(request);
        this.validator = new ResponseValidator();
    }
}
