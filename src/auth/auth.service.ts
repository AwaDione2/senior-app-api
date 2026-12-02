import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(phone: string, pin: string): Promise<{ phone: string }> {
    const existing = await this.prisma.user.findUnique({ where: { phone } });
    // A bare profile row can already exist (e.g. the back-office pre-assigned
    // a coach to this phone) without blocking registration — only a set
    // pinHash means an account already exists.
    if (existing?.pinHash) {
      throw new ConflictException('A account already exists for this phone number');
    }
    const pinHash = await bcrypt.hash(pin, 10);
    await this.prisma.user.upsert({
      where: { phone },
      update: { pinHash },
      create: { phone, pinHash },
    });
    return { phone };
  }

  async login(phone: string, pin: string): Promise<{ phone: string; token: string }> {
    const user = await this.prisma.user.findUnique({ where: { phone } });
    // Deliberately the SAME error, same message, whether the phone has no
    // account or the PIN is wrong — telling them apart would let someone
    // probe phone numbers to learn who's registered. Never split this
    // back into two branches with different messages/status codes.
    if (!user?.pinHash || !(await bcrypt.compare(pin, user.pinHash))) {
      throw new UnauthorizedException('Invalid phone number or PIN');
    }
    // Checked only after the PIN itself is confirmed correct — never
    // reveal a deactivated account by failing earlier/differently.
    if (!user.active) {
      throw new ForbiddenException('This account has been deactivated');
    }
    // TODO: issue a real JWT once the Users module tracks sessions.
    return { phone: user.phone, token: `stub-token-${phone}` };
  }
}
