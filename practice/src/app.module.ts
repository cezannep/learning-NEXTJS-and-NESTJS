import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserController } from './user/user.controller.js';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { UserService } from './user/user.service.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({
        path: "*",
        method: RequestMethod.ALL,
      });
  }
}
