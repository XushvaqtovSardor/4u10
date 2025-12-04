import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBranchDto, UpdateBranchDto } from './dto/branch.dto';

@Injectable()
export class BranchsService {
  constructor(private prisma: PrismaService) {}

  async create(createBranchDto: CreateBranchDto) {
    return await this.prisma.branch.create({
      data: createBranchDto,
    });
  }

  async findAll() {
    return await this.prisma.branch.findMany({
      include: {
        rooms: true,
        courses: true,
        groups: true,
      },
    });
  }

  async findOne(id: number) {
    const branch = await this.prisma.branch.findUnique({
      where: { id },
      include: {
        rooms: true,
        courses: true,
        groups: true,
      },
    });

    if (!branch) {
      throw new NotFoundException(`Branch with ID ${id} not found`);
    }

    return branch;
  }

  async update(id: number, updateBranchDto: UpdateBranchDto) {
    await this.findOne(id);

    return await this.prisma.branch.update({
      where: { id },
      data: updateBranchDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.branch.delete({
      where: { id },
    });
  }
}
