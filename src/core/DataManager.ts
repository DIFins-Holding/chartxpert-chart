/**
 * ChartXpert AI - Data Management System
 * Optimized for real-time updates and large datasets
 */

import { OHLCV, TimeRange, PriceRange } from '../types';

export class DataManager {
  private data: OHLCV[] = [];
  private sortedData: OHLCV[] = [];
  private indexMap: Map<number, number> = new Map();

  constructor(initialData: OHLCV[] = []) {
    this.setData(initialData);
  }

  setData(data: OHLCV[]): void {
    this.data = [...data];
    this.sortAndIndex();
  }

  addData(candle: OHLCV): void {
    const existingIndex = this.indexMap.get(candle.timestamp);
    if (existingIndex !== undefined) {
      this.data[existingIndex] = candle;
    } else {
      this.data.push(candle);
    }
    this.sortAndIndex();
  }

  updateLastCandle(candle: OHLCV): void {
    if (this.data.length === 0) {
      this.addData(candle);
      return;
    }

    const lastCandle = this.data[this.data.length - 1];
    if (lastCandle.timestamp === candle.timestamp) {
      this.data[this.data.length - 1] = candle;
      this.sortedData[this.sortedData.length - 1] = candle;
    } else {
      this.addData(candle);
    }
  }

  private sortAndIndex(): void {
    this.sortedData = [...this.data].sort((a, b) => a.timestamp - b.timestamp);
    this.indexMap.clear();
    this.sortedData.forEach((candle, index) => {
      this.indexMap.set(candle.timestamp, index);
    });
  }

  getData(): OHLCV[] {
    return this.sortedData;
  }

  getDataInRange(timeRange: TimeRange): OHLCV[] {
    const startIndex = this.findIndexByTimestamp(timeRange.start);
    const endIndex = this.findIndexByTimestamp(timeRange.end);
    return this.sortedData.slice(startIndex, endIndex + 1);
  }

  findIndexByTimestamp(timestamp: number): number {
    let left = 0;
    let right = this.sortedData.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const midTimestamp = this.sortedData[mid].timestamp;

      if (midTimestamp === timestamp) {
        return mid;
      } else if (midTimestamp < timestamp) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return Math.max(0, Math.min(left, this.sortedData.length - 1));
  }

  getPriceRange(timeRange: TimeRange): PriceRange {
    const data = this.getDataInRange(timeRange);
    if (data.length === 0) {
      return { min: 0, max: 0 };
    }

    let min = Infinity;
    let max = -Infinity;

    for (const candle of data) {
      if (candle.low < min) min = candle.low;
      if (candle.high > max) max = candle.high;
    }

    return { min, max };
  }

  getVolumeRange(timeRange: TimeRange): { min: number; max: number } {
    const data = this.getDataInRange(timeRange);
    if (data.length === 0) {
      return { min: 0, max: 0 };
    }

    let min = Infinity;
    let max = -Infinity;

    for (const candle of data) {
      if (candle.volume < min) min = candle.volume;
      if (candle.volume > max) max = candle.volume;
    }

    return { min, max };
  }

  getLastCandle(): OHLCV | null {
    return this.sortedData.length > 0 ? this.sortedData[this.sortedData.length - 1] : null;
  }

  getFirstCandle(): OHLCV | null {
    return this.sortedData.length > 0 ? this.sortedData[0] : null;
  }

  count(): number {
    return this.sortedData.length;
  }

  clear(): void {
    this.data = [];
    this.sortedData = [];
    this.indexMap.clear();
  }
}
