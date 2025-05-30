import { createClient } from "@/app/server";

export class WithAuth {
    protected async fetch(url: string, config?: RequestInit) {
        const supabase = await createClient();
        const { data: { session } } = await supabase.auth.getSession();
        const access_token = session?.access_token;
        const headers = {
            "Authorization": `Bearer ${access_token}`,
        }
        return fetch(url, { ...config, headers: { ...config?.headers, ...headers } });
    }



    public async logout() {
        const supabase = await createClient();
        const { error } = await supabase.auth.signOut(); // Signs out the user
        if (error) {
            throw new Error('Logout failed: ' + error.message);
        }
        return 'Logged out successfully';
    }
}