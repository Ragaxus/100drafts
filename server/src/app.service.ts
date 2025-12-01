import { Injectable } from '@nestjs/common';
import DraftSummaryProps from '../../shared/DraftSummaryProps';

@Injectable()
export class AppService {
  getDraftSummaries(): DraftSummaryProps[] {
    return [
      {
        draftNumber: 1,
        cubeName: 'The State of Nature',
        cubeUrl: 'https://cubecobra.com/cube/list/8ofnature',
        date: new Date('11/22/2025'),
        record: '1-2',
      },
      {
        draftNumber: 2,
        cubeName: 'Esper Cube',
        cubeUrl: 'https://cubecobra.com/cube/list/augurofbolas',
        date: new Date('11/23/2025'),
        record: '1-2',
      },
      {
        draftNumber: 3,
        cubeName: "Alex's Artifacts",
        cubeUrl:
          'https://cubecobra.com/cube/list/artifact-super-happy-fun-time',
        date: new Date('11/24/2025'),
        record: '2-1',
      },
    ];
  }
}
