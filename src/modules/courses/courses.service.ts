import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';


@Injectable()
export class CoursesService {
constructor(private prisma: PrismaService) {}


async listAll() {
return this.prisma.courses.findMany({ take: 50 });
}


async findOne(id: string) {
return this.prisma.courses.findUnique({ where: { id } });
}
}