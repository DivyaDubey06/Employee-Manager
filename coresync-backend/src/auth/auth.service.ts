// CoreSync AI - Auth Service with Cybercrime Telemetry
import { Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

// In a real environment, PrismaService would be injected
class PrismaMock {
  activityLog = {
    create: async (data: any) => data,
    count: async (query: any) => 3, // mock count
  };
  suggestionReport = {
    create: async (data: any) => data,
  };
  employee = {
    findUnique: async (query: any) => null,
  };
}

@Injectable()
export class AuthService {
  private prisma = new PrismaMock(); // Simulated for compiling compatibility
  private loginFailuresCache = new Map<string, { count: number; lastAttempt: number }>();

  // Check login credentials and log activities (with security anomaly tracing)
  async login(email: string, pass: string, ipAddress: string, userAgent: string) {
    // 1. Cybercrime Prevention: Check if this IP is temporarily rate-limited
    const ipCache = this.loginFailuresCache.get(ipAddress);
    if (ipCache && ipCache.count >= 5 && Date.now() - ipCache.lastAttempt < 300000) {
      // 5 min block on consecutive failures
      throw new ForbiddenException('IP temporarily blocked due to multiple authentication failures.');
    }

    // 2. Fetch User (Simulated DB flow)
    const user = await this.prisma.employee.findUnique({ where: { email } });
    if (!user) {
      this.handleLoginFailure(email, ipAddress, userAgent, 'User not found');
      throw new UnauthorizedException('Invalid credentials');
    }

    // 3. Compare passwords
    const isMatch = await bcrypt.compare(pass, 'dummyHash');
    if (!isMatch) {
      this.handleLoginFailure(email, ipAddress, userAgent, 'Password mismatch');
      throw new UnauthorizedException('Invalid credentials');
    }

    // 4. Reset IP failure stats on success
    this.loginFailuresCache.delete(ipAddress);

    // 5. Create activity log
    await this.prisma.activityLog.create({
      data: {
        action: 'USER_LOGIN_SUCCESS',
        ipAddress,
        userAgent,
        employeeId: 'employee-uuid',
        isAnomaly: false,
      },
    });

    return {
      accessToken: 'jwt_token_example_xxx',
      user: {
        id: 'employee-uuid',
        email,
        role: 'EMPLOYEE',
      },
    };
  }

  // Detect and report authentication brute force (cybercrime telemetry)
  private async handleLoginFailure(email: string, ipAddress: string, userAgent: string, reason: string) {
    const now = Date.now();
    const current = this.loginFailuresCache.get(ipAddress) || { count: 0, lastAttempt: now };
    
    current.count += 1;
    current.lastAttempt = now;
    this.loginFailuresCache.set(ipAddress, current);

    const isBruteForceAttempt = current.count >= 3;

    // Log the failed login
    await this.prisma.activityLog.create({
      data: {
        action: 'USER_LOGIN_FAILURE',
        ipAddress,
        userAgent,
        metadata: { email, reason, attemptCount: current.count },
        isAnomaly: isBruteForceAttempt,
      },
    });

    // Automatically create a Cybercrime Alert Report if threshold is breached
    if (isBruteForceAttempt) {
      console.warn(`[SECURITY ALERT] Suspicious brute-force behavior detected from IP ${ipAddress}. Flagging as anomaly.`);
      await this.prisma.suggestionReport.create({
        data: {
          title: `Automated Incident: Brute Force Attempt`,
          description: `Multiple failed authentications (${current.count} attempts) detected from IP address ${ipAddress} targeting user account: ${email}. Source client: ${userAgent}`,
          type: 'CYBERCRIME_ALERT',
          status: 'UNDER_INVESTIGATION',
          reporterId: 'SYSTEM',
        },
      });
    }
  }
}
