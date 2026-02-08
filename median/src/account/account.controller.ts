import { Body, Controller, Get, Param, Post, Put, Delete } from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { AccountService } from "./account.service";
import { CreateAccountRequest } from "./dto/create-account.request";
import { EditAccountRequest } from "./dto/edit-account.request";
import { AccountResponse } from "./dto/account.response";
import { ErrorResponse } from "./dto/error.response";

@ApiTags("Account")
@ApiBearerAuth()
@Controller("account")
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post()
  @ApiOperation({ summary: "Créer un compte utilisateur" })
  @ApiBody({ type: CreateAccountRequest })
  @ApiResponse({ status: 201, type: AccountResponse })
  @ApiResponse({ status: 400, type: ErrorResponse })
  create(@Body() body: CreateAccountRequest): Promise<AccountResponse> {
    return this.accountService.create(body);
  }

  @Get()
  @ApiOperation({ summary: "Lister tous les comptes" })
  @ApiResponse({ status: 200, type: [AccountResponse] })
  findAll(): Promise<AccountResponse[]> {
    return this.accountService.findAll();
  }

  @Get(":uid")
  @ApiOperation({ summary: "Récupérer un compte par UID" })
  @ApiParam({ name: "uid", description: "UID du compte" })
  @ApiResponse({ status: 200, type: AccountResponse })
  @ApiResponse({ status: 404, type: ErrorResponse })
  findOne(@Param("uid") uid: string): Promise<AccountResponse> {
    return this.accountService.findOne(uid);
  }

  @Put(":uid")
  @ApiOperation({ summary: "Mettre à jour un compte" })
  @ApiParam({ name: "uid", description: "UID du compte" })
  @ApiBody({ type: EditAccountRequest })
  @ApiResponse({ status: 200, type: AccountResponse })
  @ApiResponse({ status: 404, type: ErrorResponse })
  update(
    @Param("uid") uid: string,
    @Body() body: EditAccountRequest,
  ): Promise<AccountResponse> {
    return this.accountService.update(uid, body);
  }
  
}
