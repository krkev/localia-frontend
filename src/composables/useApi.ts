/**
 * API Composable
 * Provide API access to Vue components via composable
 */

import { searchService, placeService, authService } from '@/api/services';
import client from '@/api/client';
import ENDPOINTS from '@/api/endpoints';

export const useApi = () => {
  return {
    search: searchService,
    places: placeService,
    auth: authService,
    client,
    ENDPOINTS,
  };
};

export default useApi;
