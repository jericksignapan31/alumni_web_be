import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  role_name: string;

  @IsString()
  @MaxLength(255)
  description?: string;
}

export class UpdateRoleDto {
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  role_name?: string;

  @IsString()
  @MaxLength(255)
  description?: string;
}
