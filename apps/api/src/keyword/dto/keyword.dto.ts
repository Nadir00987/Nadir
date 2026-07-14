import { IsString, IsArray, IsOptional } from 'class-validator';
export class BulkDto {
  @IsArray() @IsString({ each: true }) terms: string[];
}
export class ResearchQuery {
  @IsString() q: string;
  @IsOptional() @IsString() country?: string;
}