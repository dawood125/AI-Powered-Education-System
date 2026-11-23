import { ITenant } from '../modules/tenants/tenant.model';
import { UserRole } from '../modules/users/user.model';

declare global {
  namespace Express {
    interface Request {
      tenant?: ITenant | null;
      user?: { userId: string; role: UserRole; tenantId?: string | null };
    }
  }
}