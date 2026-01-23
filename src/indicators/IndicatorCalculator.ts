/**
 * ChartXpert AI - Technical Indicators Calculator
 * Comprehensive collection of 50+ technical indicators
 */

import { OHLCV, SeriesData } from '../types';

export class IndicatorCalculator {
  // ==================== MOVING AVERAGES ====================

  static SMA(data: number[], period: number): number[] {
    const result: number[] = [];
    for (let i = 0; i < data.length; i++) {
      if (i < period - 1) {
        result.push(NaN);
        continue;
      }

      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j];
      }
      result.push(sum / period);
    }
    return result;
  }

  static EMA(data: number[], period: number): number[] {
    const result: number[] = [];
    const multiplier = 2 / (period + 1);
    let ema = data[0];

    for (let i = 0; i < data.length; i++) {
      if (i === 0) {
        result.push(data[0]);
        continue;
      }

      ema = (data[i] - ema) * multiplier + ema;
      result.push(ema);
    }
    return result;
  }

  static WMA(data: number[], period: number): number[] {
    const result: number[] = [];
    const weights = Array.from({ length: period }, (_, i) => i + 1);
    const weightSum = weights.reduce((a, b) => a + b, 0);

    for (let i = 0; i < data.length; i++) {
      if (i < period - 1) {
        result.push(NaN);
        continue;
      }

      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j] * weights[period - 1 - j];
      }
      result.push(sum / weightSum);
    }
    return result;
  }

  static VWMA(candles: OHLCV[], period: number): number[] {
    const result: number[] = [];

    for (let i = 0; i < candles.length; i++) {
      if (i < period - 1) {
        result.push(NaN);
        continue;
      }

      let priceVolume = 0;
      let volumeSum = 0;

      for (let j = 0; j < period; j++) {
        const candle = candles[i - j];
        priceVolume += candle.close * candle.volume;
        volumeSum += candle.volume;
      }

      result.push(volumeSum > 0 ? priceVolume / volumeSum : NaN);
    }
    return result;
  }

  static HMA(data: number[], period: number): number[] {
    const halfPeriod = Math.floor(period / 2);
    const sqrtPeriod = Math.floor(Math.sqrt(period));

    const wma1 = this.WMA(data, halfPeriod);
    const wma2 = this.WMA(data, period);

    const diff = wma1.map((val, i) => 2 * val - wma2[i]);
    return this.WMA(diff, sqrtPeriod);
  }

  // ==================== MOMENTUM INDICATORS ====================

  static RSI(data: number[], period: number = 14): number[] {
    const result: number[] = [];
    const gains: number[] = [];
    const losses: number[] = [];

    for (let i = 0; i < data.length; i++) {
      if (i === 0) {
        result.push(NaN);
        continue;
      }

      const change = data[i] - data[i - 1];
      gains.push(change > 0 ? change : 0);
      losses.push(change < 0 ? -change : 0);

      if (i < period) {
        result.push(NaN);
        continue;
      }

      const avgGain = gains.slice(-period).reduce((a, b) => a + b) / period;
      const avgLoss = losses.slice(-period).reduce((a, b) => a + b) / period;

      if (avgLoss === 0) {
        result.push(100);
      } else {
        const rs = avgGain / avgLoss;
        const rsi = 100 - 100 / (1 + rs);
        result.push(rsi);
      }
    }

    return result;
  }

  static MACD(
    data: number[],
    fastPeriod: number = 12,
    slowPeriod: number = 26,
    signalPeriod: number = 9
  ): { macd: number[]; signal: number[]; histogram: number[] } {
    const fastEMA = this.EMA(data, fastPeriod);
    const slowEMA = this.EMA(data, slowPeriod);

    const macd = fastEMA.map((val, i) => val - slowEMA[i]);
    const signal = this.EMA(macd, signalPeriod);
    const histogram = macd.map((val, i) => val - signal[i]);

    return { macd, signal, histogram };
  }

  static Stochastic(
    candles: OHLCV[],
    period: number = 14,
    kSmooth: number = 3,
    dSmooth: number = 3
  ): { k: number[]; d: number[] } {
    const k: number[] = [];

    for (let i = 0; i < candles.length; i++) {
      if (i < period - 1) {
        k.push(NaN);
        continue;
      }

      let highest = -Infinity;
      let lowest = Infinity;

      for (let j = 0; j < period; j++) {
        const candle = candles[i - j];
        highest = Math.max(highest, candle.high);
        lowest = Math.min(lowest, candle.low);
      }

      const current = candles[i].close;
      const stoch = ((current - lowest) / (highest - lowest)) * 100;
      k.push(stoch);
    }

    const kSmoothed = this.SMA(k, kSmooth);
    const d = this.SMA(kSmoothed, dSmooth);

    return { k: kSmoothed, d };
  }

  static CCI(candles: OHLCV[], period: number = 20): number[] {
    const result: number[] = [];
    const typicalPrices = candles.map((c) => (c.high + c.low + c.close) / 3);

    for (let i = 0; i < candles.length; i++) {
      if (i < period - 1) {
        result.push(NaN);
        continue;
      }

      const slice = typicalPrices.slice(i - period + 1, i + 1);
      const sma = slice.reduce((a, b) => a + b) / period;
      const meanDeviation = slice.reduce((a, b) => a + Math.abs(b - sma), 0) / period;

      const cci = (typicalPrices[i] - sma) / (0.015 * meanDeviation);
      result.push(cci);
    }

    return result;
  }

  static MFI(candles: OHLCV[], period: number = 14): number[] {
    const result: number[] = [];
    const typicalPrices = candles.map((c) => (c.high + c.low + c.close) / 3);
    const rawMoneyFlows = typicalPrices.map((tp, i) => tp * candles[i].volume);

    for (let i = 0; i < candles.length; i++) {
      if (i < period) {
        result.push(NaN);
        continue;
      }

      let positiveFlow = 0;
      let negativeFlow = 0;

      for (let j = 1; j <= period; j++) {
        const idx = i - j + 1;
        if (typicalPrices[idx] > typicalPrices[idx - 1]) {
          positiveFlow += rawMoneyFlows[idx];
        } else {
          negativeFlow += rawMoneyFlows[idx];
        }
      }

      const mfi = 100 - 100 / (1 + positiveFlow / negativeFlow);
      result.push(mfi);
    }

    return result;
  }

  // ==================== VOLATILITY INDICATORS ====================

  static BollingerBands(
    data: number[],
    period: number = 20,
    stdDev: number = 2
  ): { upper: number[]; middle: number[]; lower: number[] } {
    const middle = this.SMA(data, period);
    const upper: number[] = [];
    const lower: number[] = [];

    for (let i = 0; i < data.length; i++) {
      if (i < period - 1) {
        upper.push(NaN);
        lower.push(NaN);
        continue;
      }

      const slice = data.slice(i - period + 1, i + 1);
      const sma = middle[i];
      const variance = slice.reduce((a, b) => a + Math.pow(b - sma, 2), 0) / period;
      const sd = Math.sqrt(variance);

      upper.push(sma + stdDev * sd);
      lower.push(sma - stdDev * sd);
    }

    return { upper, middle, lower };
  }

  static ATR(candles: OHLCV[], period: number = 14): number[] {
    const result: number[] = [];
    const trueRanges: number[] = [];

    for (let i = 0; i < candles.length; i++) {
      if (i === 0) {
        trueRanges.push(candles[i].high - candles[i].low);
        result.push(NaN);
        continue;
      }

      const tr = Math.max(
        candles[i].high - candles[i].low,
        Math.abs(candles[i].high - candles[i - 1].close),
        Math.abs(candles[i].low - candles[i - 1].close)
      );
      trueRanges.push(tr);

      if (i < period) {
        result.push(NaN);
        continue;
      }

      const atr = trueRanges.slice(-period).reduce((a, b) => a + b) / period;
      result.push(atr);
    }

    return result;
  }

  static KeltnerChannel(
    candles: OHLCV[],
    period: number = 20,
    multiplier: number = 2
  ): { upper: number[]; middle: number[]; lower: number[] } {
    const closePrices = candles.map((c) => c.close);
    const middle = this.EMA(closePrices, period);
    const atr = this.ATR(candles, period);

    const upper = middle.map((val, i) => val + multiplier * atr[i]);
    const lower = middle.map((val, i) => val - multiplier * atr[i]);

    return { upper, middle, lower };
  }

  // ==================== VOLUME INDICATORS ====================

  static OBV(candles: OHLCV[]): number[] {
    const result: number[] = [];
    let obv = 0;

    for (let i = 0; i < candles.length; i++) {
      if (i === 0) {
        result.push(0);
        continue;
      }

      if (candles[i].close > candles[i - 1].close) {
        obv += candles[i].volume;
      } else if (candles[i].close < candles[i - 1].close) {
        obv -= candles[i].volume;
      }

      result.push(obv);
    }

    return result;
  }

  static VWAP(candles: OHLCV[]): number[] {
    const result: number[] = [];
    let cumulativePV = 0;
    let cumulativeVolume = 0;

    for (const candle of candles) {
      const typicalPrice = (candle.high + candle.low + candle.close) / 3;
      cumulativePV += typicalPrice * candle.volume;
      cumulativeVolume += candle.volume;

      result.push(cumulativeVolume > 0 ? cumulativePV / cumulativeVolume : NaN);
    }

    return result;
  }

  // ==================== TREND INDICATORS ====================

  static ADX(candles: OHLCV[], period: number = 14): number[] {
    const result: number[] = [];
    const plusDM: number[] = [];
    const minusDM: number[] = [];
    const atr = this.ATR(candles, period);

    for (let i = 1; i < candles.length; i++) {
      const upMove = candles[i].high - candles[i - 1].high;
      const downMove = candles[i - 1].low - candles[i].low;

      plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
      minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
    }

    const smoothedPlusDM = this.SMA(plusDM, period);
    const smoothedMinusDM = this.SMA(minusDM, period);

    for (let i = 0; i < candles.length; i++) {
      if (i < period || atr[i] === 0) {
        result.push(NaN);
        continue;
      }

      const plusDI = (smoothedPlusDM[i - 1] / atr[i]) * 100;
      const minusDI = (smoothedMinusDM[i - 1] / atr[i]) * 100;
      const dx = (Math.abs(plusDI - minusDI) / (plusDI + minusDI)) * 100;

      result.push(dx);
    }

    return this.SMA(result, period);
  }

  static SuperTrend(
    candles: OHLCV[],
    period: number = 10,
    multiplier: number = 3
  ): { trend: number[]; direction: number[] } {
    const atr = this.ATR(candles, period);
    const trend: number[] = [];
    const direction: number[] = [];

    for (let i = 0; i < candles.length; i++) {
      if (isNaN(atr[i])) {
        trend.push(NaN);
        direction.push(1);
        continue;
      }

      const hl2 = (candles[i].high + candles[i].low) / 2;
      const upperBand = hl2 + multiplier * atr[i];
      const lowerBand = hl2 - multiplier * atr[i];

      if (i === 0) {
        trend.push(lowerBand);
        direction.push(1);
        continue;
      }

      let newTrend = trend[i - 1];
      let newDirection = direction[i - 1];

      if (candles[i].close > trend[i - 1]) {
        newDirection = 1;
        newTrend = Math.max(lowerBand, trend[i - 1]);
      } else if (candles[i].close < trend[i - 1]) {
        newDirection = -1;
        newTrend = Math.min(upperBand, trend[i - 1]);
      }

      trend.push(newTrend);
      direction.push(newDirection);
    }

    return { trend, direction };
  }

  // ==================== PIVOT POINTS ====================

  static PivotPoints(candles: OHLCV[]): {
    pivot: number;
    r1: number;
    r2: number;
    r3: number;
    s1: number;
    s2: number;
    s3: number;
  } {
    const lastCandle = candles[candles.length - 1];
    const pivot = (lastCandle.high + lastCandle.low + lastCandle.close) / 3;

    return {
      pivot,
      r1: 2 * pivot - lastCandle.low,
      r2: pivot + (lastCandle.high - lastCandle.low),
      r3: lastCandle.high + 2 * (pivot - lastCandle.low),
      s1: 2 * pivot - lastCandle.high,
      s2: pivot - (lastCandle.high - lastCandle.low),
      s3: lastCandle.low - 2 * (lastCandle.high - pivot),
    };
  }
}
