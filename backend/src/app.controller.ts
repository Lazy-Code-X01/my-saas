
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Controller('api/health')
export class HealthController {
  private config = { name: 'MyApp' };

  @Get()
  checkHealth() {
    return {
      status: 'ok',
      message: `${this.config.name} API is running`,
    };
  }
}