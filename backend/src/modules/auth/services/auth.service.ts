import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "@/utils/auth";
import { UnauthorizedError } from "@/utils/exceptions";

export class AuthService {
  static async register(name: string, email: string, password: string) {
    const hashedPassword = await Bun.password.hash(password);
    
    const user = await AuthRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    if (!user) {
      throw new Error("Failed to create user");
    }

    const accessToken = generateAccessToken({ id: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ id: user.id, email: user.email });
    
    return { user, accessToken, refreshToken };
  }

  static async login(email: string, password: string) {
    const user = await AuthRepository.findByEmail(email);
    
    if (!user) {
      throw new Error("User not found");
    }

    const isPasswordValid = await Bun.password.verify(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    const accessToken = generateAccessToken({ id: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ id: user.id, email: user.email });
    
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, accessToken, refreshToken };
  }

  static async refreshToken(token: string) {
    try {
      const decoded = verifyRefreshToken(token) as any;
      const user = await AuthRepository.findById(decoded.id);
      
      if (!user) {
        throw new UnauthorizedError("User not found");
      }

      const accessToken = generateAccessToken({ id: user.id, email: user.email });
      const refreshToken = generateRefreshToken({ id: user.id, email: user.email });

      return { accessToken, refreshToken };
    } catch (error) {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }
  }

  static async getMe(userId: string) {
    const user = await AuthRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
