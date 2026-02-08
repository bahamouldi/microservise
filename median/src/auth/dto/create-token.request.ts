import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateTokenRequest {
  @ApiProperty({ description: "Login de l'utilisateur" })
  @IsString()
  login!: string;

  @ApiProperty({ description: "Mot de passe de l'utilisateur" })
  @IsString()
  password!: string;

  @ApiProperty({ description: "Origine de la connexion" })
  @IsString()
  from!: string;
}
