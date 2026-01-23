/**
 * ChartXpert AI - Area Series
 */

import { OHLCV, Point } from '../types';
import { Renderer } from '../core/Renderer';
import { TimeScale } from '../core/TimeScale';
import { PriceScale } from '../core/PriceScale';

export class AreaSeries {
  private topColor: string = 'rgba(33, 150, 243, 0.5)';
  private bottomColor: string = 'rgba(33, 150, 243, 0.1)';
  private lineColor: string = '#2196F3';
  private lineWidth: number = 2;
  private priceSource: 'open' | 'high' | 'low' | 'close' = 'close';

  constructor(
    topColor?: string,
    bottomColor?: string,
    lineColor?: string,
    lineWidth?: number
  ) {
    if (topColor) this.topColor = topColor;
    if (bottomColor) this.bottomColor = bottomColor;
    if (lineColor) this.lineColor = lineColor;
    if (lineWidth) this.lineWidth = lineWidth;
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
    const ctx = renderer.getContext();

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, priceScale.priceToY(0));
    gradient.addColorStop(0, this.topColor);
    gradient.addColorStop(1, this.bottomColor);

    // Build path
    ctx.beginPath();
    for (let i = 0; i < data.length; i++) {
      const candle = data[i];
      const x = i * totalBarWidth + timeScale.getBarWidth() / 2;
      const price = candle[this.priceSource];
      const y = priceScale.priceToY(price);

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      points.push({ x, y });
    }

    // Close path to bottom
    const lastPoint = points[points.length - 1];
    const firstPoint = points[0];
    const bottomY = priceScale.priceToY(0);

    ctx.lineTo(lastPoint.x, bottomY);
    ctx.lineTo(firstPoint.x, bottomY);
    ctx.closePath();

    // Fill area
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line on top
    renderer.drawPath(points, this.lineColor, this.lineWidth, false);
  }

  setColors(topColor: string, bottomColor: string, lineColor: string): void {
    this.topColor = topColor;
    this.bottomColor = bottomColor;
    this.lineColor = lineColor;
  }
}
