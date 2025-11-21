import { Controller, Get, Param } from '@nestjs/common';
import { CoursesService } from './courses.service';


@Controller('courses')
export class CoursesController {
constructor(private readonly coursesService: CoursesService) {}


@Get()
list() {
return this.coursesService.listAll();
}


@Get(':id')
get(@Param('id') id: string) {
return this.coursesService.findOne(id);
}
}