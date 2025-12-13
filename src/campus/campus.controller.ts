import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CampusService } from './campus.service';
import { CreateCampusDto, UpdateCampusDto } from '../dtos/campus.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Campus')
@Controller('campus')
export class CampusController {
  constructor(private campusService: CampusService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new campus' })
  @ApiResponse({ status: 201, description: 'Campus created successfully' })
  async create(@Body() createCampusDto: CreateCampusDto) {
    return this.campusService.create(createCampusDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all campuses' })
  @ApiResponse({ status: 200, description: 'List of all campuses' })
  async findAll() {
    return this.campusService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get campus by ID' })
  @ApiResponse({ status: 200, description: 'Campus found' })
  @ApiResponse({ status: 404, description: 'Campus not found' })
  async findOne(@Param('id') id: number) {
    return this.campusService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update campus' })
  @ApiResponse({ status: 200, description: 'Campus updated successfully' })
  async update(
    @Param('id') id: number,
    @Body() updateCampusDto: UpdateCampusDto,
  ) {
    return this.campusService.update(id, updateCampusDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete campus' })
  @ApiResponse({ status: 200, description: 'Campus deleted successfully' })
  async delete(@Param('id') id: number) {
    return this.campusService.delete(id);
  }
}
