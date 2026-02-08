import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateAccountRequest } from "./dto/create-account.request";
import { EditAccountRequest } from "./dto/edit-account.request";

@Injectable()
export class AccountService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.account.findMany({
      select: {
        uid: true,
        login: true,
        roles: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async create(data: CreateAccountRequest) {
    const created = await this.prisma.account.create({
      data,
      select: {
        uid: true,
        login: true,
        roles: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return created;
  }

  async findOne(uid: string) {
    const account = await this.prisma.account.findUnique({
      where: { uid },
      select: {
        uid: true,
        login: true,
        roles: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!account) throw new NotFoundException("Aucun utilisateur trouvé avec l'UID donné");
    return account;
  }

  async update(uid: string, data: EditAccountRequest) {
    const updated = await this.prisma.account.update({
      where: { uid },
      data,
      select: {
        uid: true,
        login: true,
        roles: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return updated;
  }
  async remove(uid: string): Promise<void> {
  await this.prisma.account.delete({ where: { uid } });
}

}
