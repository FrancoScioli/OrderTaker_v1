import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateAddonDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  price: number;
}
