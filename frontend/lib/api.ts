let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Remove trailing slash if present
apiUrl = apiUrl.replace(/\/$/, '');

// Ensure the URL ends with /api
if (!apiUrl.endsWith('/api')) {
    apiUrl += '/api';
}

const API_URL = apiUrl;

export const isValidToken = (t: any) => t && t !== 'null' && t !== 'undefined';

interface FetchOptions extends RequestInit {
    token?: string;
}

class ApiClient {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    private async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
        const { token, ...fetchOptions } = options;

        const headers: any = {
            ...options.headers,
        };

        if (!(fetchOptions.body instanceof FormData)) {
            headers['Content-Type'] = 'application/json';
        }

        if (isValidToken(token)) {
            headers['Authorization'] = `Bearer ${token}`;
        } else {
            // Try to get token from localStorage
            const storedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
            if (isValidToken(storedToken)) {
                headers['Authorization'] = `Bearer ${storedToken}`;
            }
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            ...fetchOptions,
            headers,
        });

        if (!response.ok) {
            // Handle 401 Unauthorized errors globally
            if (response.status === 401 && !endpoint.includes('/auth/login')) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('token');
                    // We don't use router.push here because we're not in a component
                    window.location.href = '/login';
                }
            }

            const error = await response.json().catch(() => ({ detail: 'An error occurred' }));

            // Handle FastAPI validation errors (422)
            if (response.status === 422 && error.detail && Array.isArray(error.detail)) {
                const messages = error.detail.map((err: any) => `${err.loc.join('.')}: ${err.msg}`);
                throw new Error(messages.join(', '));
            }

            throw new Error(typeof error.detail === 'string' ? error.detail : JSON.stringify(error.detail) || 'An error occurred');
        }

        return response.json();
    }

    // Auth
    async register(email: string, password: string, businessName: string) {
        return this.request('/auth/register/reseller', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password,
                role: 'reseller',
                business_name: businessName,
            }),
        });
    }

    async login(email: string, password: string) {
        return this.request<{ access_token: string }>('/auth/login/json', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    }

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    // Reseller
    async getResellerProfile() {
        return this.request('/resellers/profile');
    }

    async updateResellerProfile(data: any) {
        return this.request('/resellers/profile', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async updateBranding(data: any) {
        return this.request('/resellers/branding', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async uploadLogo(file: File) {
        const formData = new FormData();
        formData.append('file', file);
        return this.request<{ logo_url: string }>('/resellers/logo', {
            method: 'POST',
            body: formData,
        });
    }

    async uploadBanner(file: File) {
        const formData = new FormData();
        formData.append('file', file);
        return this.request<{ banner_url: string }>('/resellers/banner', {
            method: 'POST',
            body: formData,
        });
    }

    async updateStorefrontConfig(data: any) {
        return this.request('/resellers/storefront-config', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async getStorefrontConfig() {
        return this.request('/resellers/storefront-config');
    }

    getMediaUrl(path: string | null | undefined) {
        if (!path) return '';
        if (path.startsWith('http') || path.startsWith('data:')) return path;

        // Normalize path
        let normalizedPath = path;
        if (!normalizedPath.startsWith('/')) {
            normalizedPath = '/' + normalizedPath;
        }

        const backendBase = this.baseUrl.replace(/\/api$/, '');

        // If the path already includes the domain (sometimes happens in seed data)
        if (normalizedPath.includes('http')) {
            return normalizedPath;
        }

        return `${backendBase}${normalizedPath}`;
    }

    async getDashboardStats() {
        return this.request('/resellers/dashboard/stats');
    }

    async getOnboardingStatus() {
        return this.request('/resellers/onboarding-status');
    }

    async publishStore() {
        return this.request('/resellers/publish', { method: 'POST' });
    }

    // Products
    async getCatalog(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/products/catalog?${searchParams.toString()}`);
    }

    async getCategories() {
        return this.request<string[]>('/products/catalog/categories');
    }

    async getMaterials() {
        return this.request<string[]>('/products/catalog/materials');
    }

    async updateDomain(data: { subdomain: string; custom_domain?: string }) {
        return this.request('/resellers/domain', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async getMyProducts(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/products/my-products?${searchParams.toString()}`);
    }

    async addProduct(productId: number, retailPrice: number, options: any = {}) {
        return this.request('/products/my-products', {
            method: 'POST',
            body: JSON.stringify({
                product_id: productId,
                retail_price: retailPrice,
                ...options,
            }),
        });
    }

    async updateMyProduct(resellerProductId: number, data: any) {
        return this.request(`/products/my-products/${resellerProductId}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async removeMyProduct(resellerProductId: number) {
        return this.request(`/products/my-products/${resellerProductId}`, {
            method: 'DELETE',
        });
    }

    // Orders
    async getOrders(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/orders?${searchParams.toString()}`);
    }

    async getOrder(orderId: number) {
        return this.request(`/orders/${orderId}`);
    }

    async updateOrderStatus(orderId: number, status: string, notes?: string) {
        return this.request(`/orders/${orderId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status, internal_notes: notes }),
        });
    }

    // Payouts
    async getPayoutBalance() {
        return this.request('/payouts/balance');
    }

    async getPayouts() {
        return this.request('/payouts');
    }

    async requestPayout(amount?: number) {
        return this.request('/payouts/request', {
            method: 'POST',
            body: JSON.stringify({ amount }),
        });
    }

    // Storefront
    async getStorefront(slug: string) {
        return this.request(`/store/${slug}`);
    }

    async getStorefrontProducts(slug: string, params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/store/${slug}/products?${searchParams.toString()}`);
    }

    async getStorefrontProduct(slug: string, productSlug: string) {
        return this.request(`/store/${slug}/products/${productSlug}`);
    }

    async createOrder(resellerSlug: string, orderData: any) {
        return this.request(`/orders/storefront/${resellerSlug}`, {
            method: 'POST',
            body: JSON.stringify(orderData),
        });
    }

    // Admin
    async getAdminDashboard() {
        return this.request('/admin/dashboard');
    }

    // Admin Product Management
    async getGlobalProducts(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/products?${searchParams.toString()}`);
    }

    async createGlobalProduct(data: any) {
        return this.request('/admin/products', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    async updateGlobalProduct(id: number, data: any) {
        return this.request(`/admin/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async deleteGlobalProduct(id: number) {
        return this.request(`/admin/products/${id}`, {
            method: 'DELETE'
        });
    }

    async getPendingProducts(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/products/pending?${searchParams.toString()}`);
    }

    async approveProduct(id: number) {
        return this.request(`/admin/products/${id}/approve`, {
            method: 'POST'
        });
    }

    async rejectProduct(id: number, reason: string) {
        return this.request(`/admin/products/${id}/reject?reason=${encodeURIComponent(reason)}`, {
            method: 'POST'
        });
    }

    // Storefront Categories
    async getStorefrontCategories(slug: string) {
        return this.request<string[]>(`/store/${slug}/categories`);
    }

    // Seller Own Inventory
    async getMyOwnInventory(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/products/my-inventory?${searchParams.toString()}`);
    }

    async toggleMarketplaceVisibility(productId: number) {
        return this.request(`/products/my-inventory/${productId}/toggle-marketplace`, {
            method: 'POST'
        });
    }

    async createMyInventory(data: any) {
        return this.request('/products/my-inventory', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    // Admin Resellers/Orders/Payouts
    async getAdminResellers(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/resellers?${searchParams.toString()}`);
    }

    async updateProfile(data: { email?: string; password?: string }) {
        return this.request('/auth/me', {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    async updateResellerStatus(id: number, isActive: boolean) {
        return this.request(`/admin/resellers/${id}/status?is_active=${isActive}`, {
            method: 'PATCH'
        });
    }

    async getAdminManufacturers(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/manufacturers?${searchParams.toString()}`);
    }

    async createAdminManufacturer(data: any) {
        return this.request('/admin/manufacturers', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    async getAdminOrders(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/orders?${searchParams.toString()}`);
    }

    async getAdminPayouts(params: Record<string, any> = {}) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        return this.request(`/admin/payouts?${searchParams.toString()}`);
    }

    async analyzeProduct(formData: FormData) {
        return this.request('/ai/analyze-product', {
            method: 'POST',
            body: formData,
        });
    }
}

export const api = new ApiClient(API_URL);
export default api;
