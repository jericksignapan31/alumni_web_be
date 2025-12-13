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
import { DocumentRecordService } from './document-record.service';
import {
  CreateDocumentRecordDto,
  UpdateDocumentRecordDto,
} from '../dtos/document-record.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Document Records')
@Controller('document-record')
export class DocumentRecordController {
  constructor(private documentRecordService: DocumentRecordService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new document record' })
  @ApiResponse({
    status: 201,
    description: 'Document record created successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createDocumentRecordDto: CreateDocumentRecordDto) {
    return this.documentRecordService.create(createDocumentRecordDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all document records' })
  @ApiResponse({ status: 200, description: 'List of all document records' })
  async findAll() {
    return this.documentRecordService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get document record by ID' })
  @ApiResponse({ status: 200, description: 'Document record found' })
  @ApiResponse({ status: 404, description: 'Document record not found' })
  async findOne(@Param('id') id: number) {
    return this.documentRecordService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update document record' })
  @ApiResponse({
    status: 200,
    description: 'Document record updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Document record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: number,
    @Body() updateDocumentRecordDto: UpdateDocumentRecordDto,
  ) {
    return this.documentRecordService.update(id, updateDocumentRecordDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete document record' })
  @ApiResponse({
    status: 200,
    description: 'Document record deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Document record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async delete(@Param('id') id: number) {
    return this.documentRecordService.delete(id);
  }
}
