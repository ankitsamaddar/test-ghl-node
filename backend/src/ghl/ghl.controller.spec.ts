import { Test, TestingModule } from '@nestjs/testing';
import { GhlController } from './ghl.controller';

describe('GhlController', () => {
  let controller: GhlController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GhlController],
    }).compile();

    controller = module.get<GhlController>(GhlController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
