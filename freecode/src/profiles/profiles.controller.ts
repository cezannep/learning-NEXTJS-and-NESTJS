import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateProfileDTO } from './createProfile.dto.js';
import { UpdateProfile } from './updateProfile.dto.js';

@Controller('profiles')
export class ProfilesController {

    @Get()
    findall(
        @Query('age') age: number,
        @Query('name') name: string
    ) {
        return [{ age }, { name }]
    }

    @Get(':id/:name')
    getProfile(
        @Param('id') id: string,
        @Param('name') name: string

    ) {
        return [{ id, name }];
    }

    @Post()
    createProfile(@Body() createProfile: CreateProfileDTO) {
        return {
            name: createProfile.name,
            despcription: createProfile.description
        };
    }

    @Put(':id')
    updateProfile(
        @Param('id') id: string,
        @Body() updateProfile: UpdateProfile
    ) {
        return { id, name: updateProfile.name, des: updateProfile.des }
    }

    @Delete(':id')
    deleteprofile(@Param('id') id:number){
        return {id}
    }
    // @Get(":id")
    // getprofile(
    //     @Param("id") id:number
    // ){
    //     return [{id}]
    // }

    // @Get(":id/:name")
    // getprof(
    //     @Param("id") id:number,
    //     @Param('name') name:string
    // ){
    //     return [{id,name}]
    // }

}
