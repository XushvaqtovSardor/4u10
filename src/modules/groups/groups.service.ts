import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';

@Injectable()
export class GroupsService {
  constructor(private prisma: PrismaService) {}

  async create(createGroupDto: CreateGroupDto) {
    return await this.prisma.group.create({
      data: {
        name: createGroupDto.name,
        startDate: new Date(createGroupDto.startDate),
        endDate: new Date(createGroupDto.endDate),
        branchId: createGroupDto.branchId,
        courseId: createGroupDto.courseId,
      },
      include: {
        branch: true,
        course: true,
      },
    });
  }

  async findAll() {
    return await this.prisma.group.findMany({
      include: {
        branch: true,
        course: true,
      },
    });
  }

  async findOne(id: number) {
    const group = await this.prisma.group.findUnique({
      where: { id },
      include: {
        branch: true,
        course: true,
      },
    });

    if (!group) {
      throw new NotFoundException(`Group with ID ${id} not found`);
    }

    return group;
  }

  async update(id: number, updateGroupDto: UpdateGroupDto) {
    await this.findOne(id);

    const data: any = { ...updateGroupDto };

    if (updateGroupDto.startDate) {
      data.startDate = new Date(updateGroupDto.startDate);
    }
    if (updateGroupDto.endDate) {
      data.endDate = new Date(updateGroupDto.endDate);
    }

    return await this.prisma.group.update({
      where: { id },
      data,
      include: {
        branch: true,
        course: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.group.delete({
      where: { id },
    });
  }
}
