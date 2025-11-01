import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EnvSchema } from './config/env.schema';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './core/prisma/prisma.module';
import { LeadsModule } from './domains/leads/leads.module';
import { ThrottlerModule, ThrottlerGuard, seconds } from '@nestjs/throttler';
@Module({
  imports: [
    PrismaModule,
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: seconds(60), limit: 10 }], // 10 requests per 60 seconds
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (cfg) => EnvSchema.parse(cfg),
    }),
    LeadsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
