// import { axiosInstance } from "../fetch/axios";
import { WithAuth } from "../../app/supabase/with-auth";
import { axiosInstance } from "../../app/supabase/axios";


class UserServiceClass extends WithAuth {
    HOST = process.env.BELIVE_API ?? "http://localhost:3001";
    BASE_URL = `${this.HOST}/users`;



 

    public async getUser() {
        const URL = `${this.BASE_URL}/me`;
        const response = await this.fetch(URL);
        return await response.json();
    }

  


    public async isSuperAdmin() {
        const URL = `/admin/me`;
        const response = await axiosInstance.get(URL);
        return response.data;
    }


    public async logoutUser() {
        //  `${this.BASE_URL}/me`;
         await this.logout(); 
        return
    }

    public async getLoggedInUsers() {
        const URL = `/users/me`;
        const response = await axiosInstance.get(URL);
        return response.data;
    }


   





   

}

export const UserService = new UserServiceClass();