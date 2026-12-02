import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
    constructor(private readonly userService : UserService){}

    @Get()
    async getAll(){
        return this.userService.findAll();
    }
    @Get(':id')
    async getUser(@Param("id") userid:string){
        console.log(typeof userid)
        this.userService.findOne(Number(userid))
    }
    
}
