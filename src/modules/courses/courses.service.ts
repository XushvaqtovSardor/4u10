import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/course.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    return await this.prisma.course.create({
      data: createCourseDto,
      include: {
        branch: true,
      },
    });
  }

  async findAll() {
    return await this.prisma.course.findMany({
      include: {
        branch: true,
        groups: true,
      },
    });
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        branch: true,
        groups: true,
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: number, updateCourseDto: UpdateCourseDto) {
    await this.findOne(id);

    return await this.prisma.course.update({
      where: { id },
      data: updateCourseDto,
      include: {
        branch: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.course.delete({
      where: { id },
    });
  }
}
