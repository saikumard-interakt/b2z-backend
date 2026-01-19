import { Controller, Get, Query } from '@nestjs/common';
import { MarketService } from './market.service';

@Controller('markets')
export class MarketController {
  constructor(private readonly marketService: MarketService) {}

  @Get('/symbols')
  async getMarkets(@Query('quote') quote?: string) {
    return this.marketService.getMarkets(quote);
  }

  @Get('/orderbook')
  async getOrderBook(
    @Query('symbol') symbol: string,
    @Query('limit') limit = 20,
  ) {
    return this.marketService.getOrderBookSnapshot(symbol, limit);
  }
}
