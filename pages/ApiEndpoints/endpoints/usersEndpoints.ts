import { APIRequestContext } from '@playwright/test';
import { API_BASE_URL } from '../../../config/constants';

async function getusers(request: APIRequestContext) {
    return request.get(`${API_BASE_URL}/users`);
}
export default { getusers };
