import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import DraftInfo from '../../shared/DraftInfo';

@Controller('drafts')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getDraftSummaries(): DraftInfo[] {
    return this.appService.getDraftInfo();
  }
}
