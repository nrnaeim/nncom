import { log } from 'console';
import { UserRepository } from './user.repository.js';
import { CreateUserDto, UpdateUserDto } from './user.dto.js';
import { PasswordService } from '../../security/password.service.js';
import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly passwordService: PasswordService
  ) { }

  //*==== Create user =====================================
  async create(createUserDto: CreateUserDto) {
    const { phone } = createUserDto;
    const isUserExist = await this.userRepo.findByUniqeWithOutPassword(phone);
    if (isUserExist) {
      throw new ConflictException('Phone already exist');
    }
    createUserDto.password = await this.passwordService.hash(createUserDto.password);
    return this.userRepo.create(createUserDto)
  }

  //*==== Find all =====================================
  findAll() {
    return this.userRepo.findAll()
  }

  //*==== Find single user =====================================
  findOne(id: string) {
    return this.userRepo.findByUniqeWithOutPassword(id)
  }

  //*==== Update user =====================================
  update(id: string, updateUserDto: UpdateUserDto) {
    return this.userRepo.update(id, updateUserDto)
  }

  //*==== Delete user =====================================
  async remove(id: string, password: string) {
    const user = await this.userRepo.findByUniqeWithPassword(id)
    if (!user) {
      throw new BadRequestException("Invalid user ID")
    }
    const isPasswordMatched = await this.passwordService.verify(user?.password, password)
    if (!isPasswordMatched) {
      throw new UnauthorizedException("Password doesn't match")
    }
    const deletedUser = await this.userRepo.remove(id)
    if (!deletedUser) {
      throw new InternalServerErrorException("Something went wrong")
    }
    return `User delete successfull`;
  }
}
