import { Inject, Injectable } from '@nestjs/common';
import { USERrepo, type IUserRpository } from './user.repository.js';

@Injectable()
export class UserService {
    constructor(
        @Inject(USERrepo)
        private readonly userModel: IUserRpository) { }
    async findAll() {
        return this.userModel.findAll();
    }

    async createUser(data: string) {
        return this.userModel.create(data)
    }

    async deleteUser(id:number){
        return this.userModel.deleteOne(id)
    }

    async findOne(id:number){
        return this.userModel.findOne(id);
    }
}
