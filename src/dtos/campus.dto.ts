import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateCampusDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  campus_name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(255)
  location: string;
}

export class UpdateCampusDto {
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  campus_name?: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  location?: string;
}
