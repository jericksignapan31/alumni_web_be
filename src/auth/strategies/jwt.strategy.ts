import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    const secret = process.env.JWT_SECRET || 'your-secret-key';
    console.log(
      '🔐 JWT Strategy initialized with secret:',
      secret.substring(0, 10) + '***',
    );
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: any) {
    console.log('✅ JWT Payload validated:', payload);
    return {
      user_id: payload.user_id,
      email: payload.email,
      role_id: payload.role_id,
    };
  }
}
