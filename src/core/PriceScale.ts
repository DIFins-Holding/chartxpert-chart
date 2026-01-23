/**
 * ChartXpert AI - Price Scale Management
 * Logarithmic and linear scaling with auto-ranging
 */

import { PriceRange } from '../types';

export class PriceScale {
  private height: number;
  private visibleRange: PriceRange;
  private logScale: boolean = false;
  private autoScale: boolean = true;
  private margin: number = 0.1; // 10% margin

  constructor(height: number, visibleRange: PriceRange) {
    this.height = height;
    this.visibleRange = visibleRange;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  setVisibleRange(range: PriceRange): void {
    this.visibleRange = range;
  }

  setLogScale(enabled: boolean): void {
    this.logScale = enabled;
  }

  setAutoScale(enabled: boolean): void {
    this.autoScale = enabled;
  }

  setMargin(margin: number): void {
    this.margin = Math.max(0, Math.min(margin, 0.5));
  }

  priceToY(price: number): number {
    if (this.logScale) {
      const logMin = Math.log(this.visibleRange.min);
      const logMax = Math.log(this.visibleRange.max);
      const logPrice = Math.log(price);
      const ratio = (logPrice - logMin) / (logMax - logMin);
      return this.height - ratio * this.height;
    } else {
      const range = this.visibleRange.max - this.visibleRange.min;
      const ratio = (price - this.visibleRange.min) / range;
      return this.height - ratio * this.height;
    }
  }

  yToPrice(y: number): number {
    if (this.logScale) {
      const logMin = Math.log(this.visibleRange.min);
      const logMax = Math.log(this.visibleRange.max);
      const ratio = 1 - y / this.height;
      const logPrice = logMin + ratio * (logMax - logMin);
      return Math.exp(logPrice);
    } else {
      const range = this.visibleRange.max - this.visibleRange.min;
      const ratio = 1 - y / this.height;
      return this.visibleRange.min + ratio * range;
    }
  }

  autoRange(dataRange: PriceRange): void {
    if (!this.autoScale) return;

    const range = dataRange.max - dataRange.min;
    const marginValue = range * this.margin;

    this.visibleRange.min = dataRange.min - marginValue;
    this.visibleRange.max = dataRange.max + marginValue;
  }

  zoom(factor: number, centerY: number): void {
    const centerPrice = this.yToPrice(centerY);
    const range = this.visibleRange.max - this.visibleRange.min;
    const newRange = range / factor;

    const topRatio = (this.visibleRange.max - centerPrice) / range;
    const bottomRatio = (centerPrice - this.visibleRange.min) / range;

    this.visibleRange.min = centerPrice - newRange * bottomRatio;
    this.visibleRange.max = centerPrice + newRange * topRatio;
  }

  pan(deltaY: number): void {
    const range = this.visibleRange.max - this.visibleRange.min;
    const deltaPrice = (deltaY / this.height) * range;
    this.visibleRange.min += deltaPrice;
    this.visibleRange.max += deltaPrice;
  }

  formatPrice(price: number, decimals?: number): string {
    if (decimals === undefined) {
      // Auto-detect decimals based on price magnitude
      if (price >= 1000) decimals = 2;
      else if (price >= 1) decimals = 4;
      else if (price >= 0.01) decimals = 6;
      else decimals = 8;
    }

    return price.toFixed(decimals);
  }

  getPriceLabels(maxLabels: number = 10): { price: number; label: string; y: number }[] {
    const range = this.visibleRange.max - this.visibleRange.min;
    const rawInterval = range / maxLabels;

    // Round interval to nice numbers
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval)));
    const normalized = rawInterval / magnitude;
    let niceInterval: number;

    if (normalized <= 1) niceInterval = magnitude;
    else if (normalized <= 2) niceInterval = 2 * magnitude;
    else if (normalized <= 5) niceInterval = 5 * magnitude;
    else niceInterval = 10 * magnitude;

    const labels: { price: number; label: string; y: number }[] = [];
    const startPrice = Math.ceil(this.visibleRange.min / niceInterval) * niceInterval;

    for (let price = startPrice; price <= this.visibleRange.max; price += niceInterval) {
      const y = this.priceToY(price);
      const label = this.formatPrice(price);
      labels.push({ price, label, y });
    }

    return labels;
  }
}
