import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import DraftSummaryProps from '../../shared/DraftSummaryProps';

@Controller('drafts')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getDraftSummaries(): DraftSummaryProps[] {
    return this.appService.getDraftSummaries();
  }
}
