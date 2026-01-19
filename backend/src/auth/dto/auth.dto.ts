import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'deb@yopmail.com' })
  email: string;

  @ApiProperty({ example: 'Test@123' })
  password: string;
}

export class RegisterDto {
  @ApiProperty({ example: 'deb@yopmail.com' })
  email: string;

  @ApiProperty({ example: 'Test@123' })
  password: string;

  @ApiProperty({ example: 'Deb User', required: false })
  name?: string;
}
