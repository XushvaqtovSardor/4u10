import { IsString, IsInt, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @IsNotEmpty()
  price: number;

  @IsString()
  @IsNotEmpty()
  level: string;

  @IsInt()
  @IsNotEmpty()
  durationMonth: number;

  @IsInt()
  @IsNotEmpty()
  branchId: number;
}

export class UpdateCourseDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsInt()
  @IsOptional()
  price?: number;

  @IsString()
  @IsOptional()
  level?: string;

  @IsInt()
  @IsOptional()
  durationMonth?: number;

  @IsInt()
  @IsOptional()
  branchId?: number;
}
