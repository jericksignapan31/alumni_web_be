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
import { EmploymentTrackingService } from './employment-tracking.service';
import {
  CreateEmploymentTrackingDto,
  UpdateEmploymentTrackingDto,
} from '../dtos/employment-tracking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Employment Tracking')
@Controller('employment-tracking')
export class EmploymentTrackingController {
  constructor(private employmentTrackingService: EmploymentTrackingService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new employment tracking record' })
  @ApiResponse({
    status: 201,
    description: 'Employment tracking record created successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createEmploymentTrackingDto: CreateEmploymentTrackingDto,
  ) {
    return this.employmentTrackingService.create(createEmploymentTrackingDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all employment tracking records' })
  @ApiResponse({
    status: 200,
    description: 'List of all employment tracking records',
  })
  async findAll() {
    return this.employmentTrackingService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get employment tracking record by ID' })
  @ApiResponse({ status: 200, description: 'Employment tracking record found' })
  @ApiResponse({
    status: 404,
    description: 'Employment tracking record not found',
  })
  async findOne(@Param('id') id: number) {
    return this.employmentTrackingService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update employment tracking record' })
  @ApiResponse({
    status: 200,
    description: 'Employment tracking record updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Employment tracking record not found',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: number,
    @Body() updateEmploymentTrackingDto: UpdateEmploymentTrackingDto,
  ) {
    return this.employmentTrackingService.update(
      id,
      updateEmploymentTrackingDto,
    );
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete employment tracking record' })
  @ApiResponse({
    status: 200,
    description: 'Employment tracking record deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Employment tracking record not found',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async delete(@Param('id') id: number) {
    return this.employmentTrackingService.delete(id);
  }
}
