import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

interface StoredUser {
  phone: string;
  pinHash: string;
}

/**
 * In-memory stand-in for the Users table until Postgres/Supabase is wired
 * up (see "Déploiement et stockage" in the technical proposal doc).
 * Swap this.users for a real repository once TypeORM/Prisma is connected —
 * the public methods' signatures should not need to change.
 */
@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  private readonly users = new Map<string, StoredUser>();

  async register(phone: string, pin: string): Promise<{ phone: string }> {
    if (this.users.has(phone)) {
      throw new ConflictException('A account already exists for this phone number');
    }
    const pinHash = await bcrypt.hash(pin, 10);
    this.users.set(phone, { phone, pinHash });
    // So GET /admin/users lists every registered account immediately —
    // not only once the account has called PATCH /users/me at least once.
    this.usersService.getOrCreate(phone);
    return { phone };
  }

  async login(phone: string, pin: string): Promise<{ phone: string; token: string }> {
    const user = this.users.get(phone);
    // Deliberately the SAME error, same message, whether the phone has no
    // account or the PIN is wrong — telling them apart would let someone
    // probe phone numbers to learn who's registered. Never split this
    // back into two branches with different messages/status codes.
    if (!user || !(await bcrypt.compare(pin, user.pinHash))) {
      throw new UnauthorizedException('Invalid phone number or PIN');
    }
    // Checked only after the PIN itself is confirmed correct — never
    // reveal a deactivated account by failing earlier/differently.
    if (!this.usersService.getOrCreate(phone).active) {
      throw new ForbiddenException('This account has been deactivated');
    }
    // TODO: issue a real JWT once the Users module tracks sessions.
    return { phone: user.phone, token: `stub-token-${phone}` };
  }
}
