import { IsString, IsOptional, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SearchUserDto {
  @ApiProperty({
    description: 'Search query for username or wallet address',
    example: 'john_doe',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @Length(2, 100)
  q: string;
}

export class UserSearchResult {
  @ApiProperty({ description: 'User ID' })
  id: string;

  @ApiProperty({ description: 'Username (email)' })
  username: string;

  @ApiProperty({ description: 'Avatar URL', nullable: true })
  avatarUrl: string | null;

  @ApiProperty({ description: 'User level' })
  level: number;

  @ApiProperty({ description: 'Online status' })
  isOnline: boolean;

  @ApiProperty({ description: 'Wallet address', nullable: true })
  walletAddress: string | null;

  @ApiProperty({ description: 'Search relevance score' })
  relevanceScore: number;
}