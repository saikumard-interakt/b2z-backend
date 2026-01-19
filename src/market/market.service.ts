import { Injectable, Logger,BadRequestException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MarketService {
  private readonly logger = new Logger(MarketService.name);
  private cachedSymbols: any[] = [];
  private readonly BINANCE_REST = 'https://api.binance.com/api/v3';

  async loadMarkets(): Promise<void> {
    try {
      const response = await fetch(
        'https://api.binance.com/api/v3/exchangeInfo',
      );
      const data = await response.json();

      this.cachedSymbols = data.symbols.filter(
        (s) => s.status === 'TRADING',
      );

      this.logger.log(
        `Loaded ${this.cachedSymbols.length} trading symbols`,
      );
    } catch (error) {
      this.logger.error('Error fetching symbols', error);
    }
  }

  async getMarkets(quote?: string) {
    if (!this.cachedSymbols.length) {
      await this.loadMarkets();
    }

    let result = this.cachedSymbols;

    if (quote && quote !== 'ALL') {
      result = result.filter((s) => s.quoteAsset === quote);
    }

    return result.map((s) => ({
      pair: `${s.baseAsset}/${s.quoteAsset}`,
      symbol: s.symbol,
      base: s.baseAsset,
      quote: s.quoteAsset,
    }));
  }

  

  async getOrderBookSnapshot(symbol: string, limit: number) {
    if (!symbol) {
      throw new BadRequestException('symbol is required');
    }

    const { data } = await axios.get(
      `${this.BINANCE_REST}/depth`,
      {
        params: {
          symbol: symbol.toUpperCase(),
          limit,
        },
      },
    );

    return {
      symbol: symbol.toUpperCase(),
      lastUpdateId: data.lastUpdateId,
      bids: data.bids,
      asks: data.asks,
    };
  }
}
