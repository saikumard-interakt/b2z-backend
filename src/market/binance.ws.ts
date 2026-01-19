import WebSocket from 'ws';

export class BinanceOrderBookWS {
  private ws: WebSocket;

  constructor(private symbol: string) {
    const stream = `${symbol.toLowerCase()}@depth@100ms`;
    const url = `wss://stream.binance.com:9443/ws/${stream}`;

    this.ws = new WebSocket(url);

    this.ws.on('open', () => {
      console.log(`WS connected: ${symbol}`);
    });

    this.ws.on('message', (data) => {
      const msg = JSON.parse(data.toString());
      this.handleUpdate(msg);
    });

    this.ws.on('close', () => {
      console.log(`WS closed: ${symbol}`);
    });
  }

  handleUpdate(update: any) {
    console.log('OrderBook Delta:', {
      firstUpdateId: update.U,
      finalUpdateId: update.u,
      bids: update.b,
      asks: update.a,
    });
  }

  close() {
    this.ws.close();
  }
}
