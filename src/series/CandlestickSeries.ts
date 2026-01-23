/**
 * ChartXpert AI - Candlestick Series
 * High-performance candlestick rendering
 */

import { OHLCV } from '../types';
import { Renderer } from '../core/Renderer';
import { TimeScale } from '../core/TimeScale';
import { PriceScale } from '../core/PriceScale';

export class CandlestickSeries {
  private upColor: string = '#26a69a';
  private downColor: string = '#ef5350';
  private wickColor: string = '#333';

  constructor(upColor?: string, downColor?: string) {
    if (upColor) this.upColor = upColor;
    if (downColor) this.downColor = downColor;
  }

  render(
    renderer: Renderer,
    data: OHLCV[],
    timeScale: TimeScale,
    priceScale: PriceScale
  ): void {
    const barWidth = timeScale.getBarWidth();
    const barSpacing = timeScale.getBarSpacing();
    const totalBarWidth = timeScale.getTotalBarWidth();

    for (let i = 0; i < data.length; i++) {
      const candle = data[i];
      const x = i * totalBarWidth;

      const openY = priceScale.priceToY(candle.open);
      const highY = priceScale.priceToY(candle.high);
      const lowY = priceScale.priceToY(candle.low);
      const closeY = priceScale.priceToY(candle.close);

      renderer.drawCandlestick(
        x,
        openY,
        highY,
        lowY,
        closeY,
        barWidth,
        this.upColor,
        this.downColor
      );
    }
  }

  setColors(upColor: string, downColor: string): void {
    this.upColor = upColor;
    this.downColor = downColor;
  }
}
