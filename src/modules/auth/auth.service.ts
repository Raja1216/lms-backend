import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async login(body: any) {
    // placeholder login logic
    return { ok: true, payload: body };
  }
}