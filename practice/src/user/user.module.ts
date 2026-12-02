import { Module } from '@nestjs/common';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';
import { USERrepo, userRepository } from './user.repository.js';

@Module({
  controllers: [UserController],
  providers: [UserService, {
    provide: USERrepo,
    useClass: userRepository
  },
  ],
  exports: [UserService]
})
export class UserModule { }
