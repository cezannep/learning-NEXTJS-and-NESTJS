import { Injectable } from "@nestjs/common"

export interface IUserRpository {
    create(data: string): Promise<string>
    findAll(): Promise<string[]>
    findOne(id: number): Promise<string>
    updateOne(data: { id: number, data: string }): Promise<string>
    deleteOne(id: number): Promise<string>
}

export const USERrepo = "USER_REPO"

@Injectable()
export class userRepository implements IUserRpository {

    private users: string[] = ["cezanne", "jyothisree", "appoz", "ganga"];

    async create(data: string): Promise<string> {
        this.users.push(data);
        return "user created";
    }

    async deleteOne(id: number): Promise<string> {
        this.users.splice(id, 1);
        return "user Deleted sucefully"
    }

    async findAll(): Promise<string[]> {
        return this.users;
    }

    async findOne(id: number): Promise<string> {
        const res = this.users[id];
        console.log(res)
        return res;
    }

    async updateOne(data: { id: number; data: string }): Promise<string> {
        this.users[data.id] = data.data;
        return this.users[data.id];
    }

}


