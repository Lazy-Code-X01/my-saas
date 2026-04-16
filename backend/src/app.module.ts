import { Module } from '@nestjs/common';
import { AppController, HealthController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { S3Module } from './s3/s3.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [PrismaModule, AuthModule, S3Module, EmailModule],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}