import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt from "bcrypt" // Native C++ bindings . async operations offload work to a background thread
// import bcrypt from "bcryptjs" // Pure JavaScript port with zero runtime dependencies and built-in TypeScript types (in v3+).

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService
    ) { }
    
    async register(dto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const newUser = await this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                password: hashedPassword
            }
        });

        return newUser;
    }
}
