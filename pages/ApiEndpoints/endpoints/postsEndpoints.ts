import { APIRequestContext } from '@playwright/test';
import { API_BASE_URL } from '../../../config/constants';

async function getPostById(request: APIRequestContext, id: number) {
    return request.get(`${API_BASE_URL}/posts/${id}`);
}

export default { getPostById };
