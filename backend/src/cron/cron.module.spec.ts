import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BillingService } from '../insurance/billing.service';
import { CronController } from './cron.module';

describe('CronController', () => {
  const runDaily = jest.fn().mockResolvedValue({ charges: 1 });

  beforeEach(() => runDaily.mockClear());

  it('recusa chamadas sem o segredo configurado ou com token incorreto', () => {
    const missing = new CronController(
      { runDaily } as unknown as BillingService,
      new ConfigService({}),
    );
    const configured = new CronController(
      { runDaily } as unknown as BillingService,
      new ConfigService({ CRON_SECRET: 'segredo-de-teste' }),
    );

    expect(() => missing.runBilling('Bearer undefined')).toThrow(
      UnauthorizedException,
    );
    expect(() => configured.runBilling('Bearer errado')).toThrow(
      UnauthorizedException,
    );
    expect(runDaily).not.toHaveBeenCalled();
  });

  it('executa a cobrança apenas com o token correto', async () => {
    const controller = new CronController(
      { runDaily } as unknown as BillingService,
      new ConfigService({ CRON_SECRET: 'segredo-de-teste' }),
    );

    await expect(
      controller.runBilling('Bearer segredo-de-teste'),
    ).resolves.toEqual({ charges: 1 });
    expect(runDaily).toHaveBeenCalledTimes(1);
  });
});
