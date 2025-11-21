import { Module } from '@nestjs/common';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../../common/prisma.service';

function parseExpiresInRaw(value?: string): number | string | undefined {
  if (!value) return undefined;
  if (/^\d+$/.test(value.trim())) return Number(value.trim()); // "3600" -> 3600
  return value; // "3600s", "1h", etc.
}

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => {
        const secret = configService.get<string>('JWT_SECRET') || 'changeme';
        const rawExpires = configService.get<string | undefined>('JWT_EXPIRES_IN');
        const parsed = parseExpiresInRaw(rawExpires) ?? '3600s';

        // Cast to the exact type expected by signOptions (ms.StringValue is a branded type).
        return {
          secret,
          signOptions: {
            // `as unknown as number | import('ms').StringValue` satisfies the compiler
            expiresIn: parsed as unknown as number | import('ms').StringValue,
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService],
  exports: [AuthService],
})
export class AuthModule {}
