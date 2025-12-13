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
import { AlumniRecordService } from './alumni-record.service';
import {
  CreateAlumniRecordDto,
  UpdateAlumniRecordDto,
} from '../dtos/alumni-record.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Alumni Records')
@Controller('alumni-record')
export class AlumniRecordController {
  constructor(private alumniRecordService: AlumniRecordService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new alumni record' })
  @ApiResponse({
    status: 201,
    description: 'Alumni record created successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createAlumniRecordDto: CreateAlumniRecordDto) {
    return this.alumniRecordService.create(createAlumniRecordDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all alumni records' })
  @ApiResponse({ status: 200, description: 'List of all alumni records' })
  async findAll() {
    return this.alumniRecordService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get alumni record by ID' })
  @ApiResponse({ status: 200, description: 'Alumni record found' })
  @ApiResponse({ status: 404, description: 'Alumni record not found' })
  async findOne(@Param('id') id: number) {
    return this.alumniRecordService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update alumni record' })
  @ApiResponse({
    status: 200,
    description: 'Alumni record updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Alumni record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: number,
    @Body() updateAlumniRecordDto: UpdateAlumniRecordDto,
  ) {
    return this.alumniRecordService.update(id, updateAlumniRecordDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete alumni record' })
  @ApiResponse({
    status: 200,
    description: 'Alumni record deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Alumni record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async delete(@Param('id') id: number) {
    return this.alumniRecordService.delete(id);
  }
}
