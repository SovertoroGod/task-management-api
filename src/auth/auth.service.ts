import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt from "bcrypt" // Native C++ bindings . async operations offload work to a background thread
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
// import bcrypt from "bcryptjs" // Pure JavaScript port with zero runtime dependencies and built-in TypeScript types (in v3+).

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService
    ) { }
    
    async register(dto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const newUser = await this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                password: hashedPassword
            },
            select: {
                id: true,
                name: true,
                email: true,
                tasks: {
                    select: {
                        title: true,
                        description: true,
                        completed: true
                    }
                }
            }
        });

        return newUser;
    }

    async login(dto: LoginDto) {

        const isValidUser = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            },
            include: {
                tasks: true
            }
        });

        if (!isValidUser || isValidUser.password == null) {
            throw new NotFoundException("User not found");
        }

        const isValid = await bcrypt.compare(
            dto.password,
            isValidUser.password
        );

        if (!isValid) {
            throw new UnauthorizedException("User is not authorized")
        }

        const payload = {
            id: isValidUser.id,
            email: isValidUser.email
        }

        const token = await this.jwtService.signAsync(payload);

        return {
            id: isValidUser.id,
            email: isValidUser.email,
            name: isValidUser.name,
            tasks: isValidUser.tasks,
            token
        }
    }
}
