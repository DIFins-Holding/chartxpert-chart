/**
 * ChartXpert AI - Heikin-Ashi Series
 * Smoothed candlestick representation
 */

import { OHLCV } from '../types';
import { Renderer } from '../core/Renderer';
import { TimeScale } from '../core/TimeScale';
import { PriceScale } from '../core/PriceScale';

export class HeikinAshiSeries {
  private upColor: string = '#26a69a';
  private downColor: string = '#ef5350';

  constructor(upColor?: string, downColor?: string) {
    if (upColor) this.upColor = upColor;
    if (downColor) this.downColor = downColor;
  }

  private convertToHeikinAshi(data: OHLCV[]): OHLCV[] {
    if (data.length === 0) return [];

    const haData: OHLCV[] = [];
    let prevHA: OHLCV | null = null;

    for (const candle of data) {
      const haClose = (candle.open + candle.high + candle.low + candle.close) / 4;
      const haOpen = prevHA ? (prevHA.open + prevHA.close) / 2 : (candle.open + candle.close) / 2;
      const haHigh = Math.max(candle.high, haOpen, haClose);
      const haLow = Math.min(candle.low, haOpen, haClose);

      const ha: OHLCV = {
        timestamp: candle.timestamp,
        open: haOpen,
        high: haHigh,
        low: haLow,
        close: haClose,
        volume: candle.volume,
      };

      haData.push(ha);
      prevHA = ha;
    }

    return haData;
  }

  render(
    renderer: Renderer,
    data: OHLCV[],
    timeScale: TimeScale,
    priceScale: PriceScale
  ): void {
    const haData = this.convertToHeikinAshi(data);
    const barWidth = timeScale.getBarWidth();
    const totalBarWidth = timeScale.getTotalBarWidth();

    for (let i = 0; i < haData.length; i++) {
      const candle = haData[i];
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
}
