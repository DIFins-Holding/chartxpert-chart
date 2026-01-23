/**
 * ChartXpert AI - Line Series
 */

import { OHLCV, Point } from '../types';
import { Renderer } from '../core/Renderer';
import { TimeScale } from '../core/TimeScale';
import { PriceScale } from '../core/PriceScale';

export class LineSeries {
  private color: string = '#2196F3';
  private lineWidth: number = 2;
  private priceSource: 'open' | 'high' | 'low' | 'close' = 'close';

  constructor(color?: string, lineWidth?: number, priceSource?: 'open' | 'high' | 'low' | 'close') {
    if (color) this.color = color;
    if (lineWidth) this.lineWidth = lineWidth;
    if (priceSource) this.priceSource = priceSource;
  }

  render(
    renderer: Renderer,
    data: OHLCV[],
    timeScale: TimeScale,
    priceScale: PriceScale
  ): void {
    if (data.length < 2) return;

    const totalBarWidth = timeScale.getTotalBarWidth();
    const points: Point[] = [];

    for (let i = 0; i < data.length; i++) {
      const candle = data[i];
      const x = i * totalBarWidth + timeScale.getBarWidth() / 2;
      const price = candle[this.priceSource];
      const y = priceScale.priceToY(price);
      points.push({ x, y });
    }

    renderer.drawPath(points, this.color, this.lineWidth, false);
  }

  setColor(color: string): void {
    this.color = color;
  }

  setLineWidth(width: number): void {
    this.lineWidth = width;
  }

  setPriceSource(source: 'open' | 'high' | 'low' | 'close'): void {
    this.priceSource = source;
  }
}
