import {
  Controller,
  Get,
  Headers,
  Module,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { Public } from '../auth/decorators';
import { BillingService } from '../insurance/billing.service';
import { InsuranceModule } from '../insurance/insurance.module';

/** Vercel Cron chama esta rota diariamente; a chave é enviada no header Authorization. */
@ApiTags('cron')
@Public()
@SkipThrottle()
@Controller('cron')
export class CronController {
  constructor(
    private readonly billing: BillingService,
    private readonly config: ConfigService,
  ) {}

  @Get('billing')
  @ApiOperation({
    summary: 'Executa a cobrança diária (protegida por CRON_SECRET)',
  })
  runBilling(@Headers('authorization') authorization?: string) {
    const secret = this.config.get<string>('CRON_SECRET');
    if (!secret || authorization !== `Bearer ${secret}`) {
      throw new UnauthorizedException();
    }
    return this.billing.runDaily();
  }
}

@Module({ imports: [InsuranceModule], controllers: [CronController] })
export class CronModule {}
