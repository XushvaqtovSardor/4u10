import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoomDto, UpdateRoomDto } from './dto/room.dto';

@Injectable()
export class RoomsService {
  constructor(private prisma: PrismaService) {}

  async create(createRoomDto: CreateRoomDto) {
    return await this.prisma.room.create({
      data: createRoomDto,
      include: {
        branch: true,
      },
    });
  }

  async findAll() {
    return await this.prisma.room.findMany({
      include: {
        branch: true,
      },
    });
  }

  async findOne(id: number) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: {
        branch: true,
      },
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }

    return room;
  }

  async update(id: number, updateRoomDto: UpdateRoomDto) {
    await this.findOne(id);

    return await this.prisma.room.update({
      where: { id },
      data: updateRoomDto,
      include: {
        branch: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.room.delete({
      where: { id },
    });
  }
}
