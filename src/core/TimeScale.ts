/**
 * ChartXpert AI - Time Scale Management
 * Advanced time axis with intelligent formatting
 */

import { TimeRange } from '../types';

export class TimeScale {
  private width: number;
  private visibleRange: TimeRange;
  private barWidth: number = 8;
  private barSpacing: number = 2;

  constructor(width: number, visibleRange: TimeRange) {
    this.width = width;
    this.visibleRange = visibleRange;
  }

  setWidth(width: number): void {
    this.width = width;
  }

  setVisibleRange(range: TimeRange): void {
    this.visibleRange = range;
  }

  setBarWidth(width: number): void {
    this.barWidth = Math.max(1, Math.min(width, 50));
  }

  setBarSpacing(spacing: number): void {
    this.barSpacing = Math.max(0, Math.min(spacing, 10));
  }

  getBarWidth(): number {
    return this.barWidth;
  }

  getBarSpacing(): number {
    return this.barSpacing;
  }

  getTotalBarWidth(): number {
    return this.barWidth + this.barSpacing;
  }

  timestampToX(timestamp: number): number {
    const range = this.visibleRange.end - this.visibleRange.start;
    const ratio = (timestamp - this.visibleRange.start) / range;
    return ratio * this.width;
  }

  xToTimestamp(x: number): number {
    const range = this.visibleRange.end - this.visibleRange.start;
    const ratio = x / this.width;
    return this.visibleRange.start + ratio * range;
  }

  getVisibleBars(): number {
    return Math.floor(this.width / this.getTotalBarWidth());
  }

  zoom(factor: number, centerX: number): void {
    const centerTimestamp = this.xToTimestamp(centerX);
    const range = this.visibleRange.end - this.visibleRange.start;
    const newRange = range / factor;

    const leftRatio = (centerTimestamp - this.visibleRange.start) / range;
    const rightRatio = (this.visibleRange.end - centerTimestamp) / range;

    this.visibleRange.start = centerTimestamp - newRange * leftRatio;
    this.visibleRange.end = centerTimestamp + newRange * rightRatio;
  }

  pan(deltaX: number): void {
    const range = this.visibleRange.end - this.visibleRange.start;
    const deltaTime = (deltaX / this.width) * range;
    this.visibleRange.start -= deltaTime;
    this.visibleRange.end -= deltaTime;
  }

  formatTimestamp(timestamp: number, includeDate: boolean = true): string {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    if (!includeDate) {
      return `${hours}:${minutes}`;
    }

    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }

  getTimeLabels(maxLabels: number = 10): { timestamp: number; label: string; x: number }[] {
    const range = this.visibleRange.end - this.visibleRange.start;
    const interval = Math.ceil(range / maxLabels);
    const labels: { timestamp: number; label: string; x: number }[] = [];

    for (let timestamp = this.visibleRange.start; timestamp <= this.visibleRange.end; timestamp += interval) {
      const x = this.timestampToX(timestamp);
      const label = this.formatTimestamp(timestamp);
      labels.push({ timestamp, label, x });
    }

    return labels;
  }
}
