import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './common/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CoursesModule } from './modules/courses/courses.module';


@Module({
imports: [
ConfigModule.forRoot({ isGlobal: true }),
AuthModule,
UsersModule,
CoursesModule,
],
providers: [PrismaService],
})
export class AppModule {}
