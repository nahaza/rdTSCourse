import { BaseApi } from './base.api';
import { VoteIdResponseDto, VoteRequestDto, VoteResponseDto } from 'src/models/index';
import { APIResponse } from '@playwright/test';

export class Votes extends BaseApi {
    public async voteImage(data: VoteRequestDto): Promise<[APIResponse, VoteResponseDto]> {
        const response = await this.request.post('/v1/votes', {
            data: {
                image_id: data.image_id,
                sub_id: data.sub_id,
                value: data.value
            }
        });
        const voteResponse: VoteResponseDto = await response.json();

        return [response, voteResponse];
    }

    public async getVotesByVoteId(voteId: string): Promise<[APIResponse, VoteIdResponseDto]> {
        const response = await this.request.get(`/v1/votes/${voteId}`);
        const voteResponse: VoteIdResponseDto = await response.json();

        return [response, voteResponse];
    }

    public async getAllVotesBySubId(subId: string): Promise<[APIResponse, VoteIdResponseDto[]]> {
        const response = await this.request.get('/v1/votes', {
            params: {
                sub_id: subId
            }
        });
        const votesResponse: VoteIdResponseDto[] = await response.json();

        return [response, votesResponse];
    }

    public async deleteVoteById(voteId: number): Promise<APIResponse> {
        if (!voteId) {
            throw new Error('Vote ID is required to delete a vote.');
        }
        const response = await this.request.delete(`/v1/votes/${voteId}`);
        return response;
    }
}
