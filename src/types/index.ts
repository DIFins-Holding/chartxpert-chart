/**
 * ChartXpert AI - Advanced Charting Library
 * Core Type Definitions
 */

export interface OHLCV {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TimeRange {
  start: number;
  end: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

export type ChartType =
  | 'candlestick'
  | 'line'
  | 'area'
  | 'bar'
  | 'heikin-ashi'
  | 'renko'
  | 'kagi'
  | 'point-figure'
  | 'baseline';

export type TimeFrame =
  | '1s'
  | '5s'
  | '15s'
  | '30s'
  | '1m'
  | '3m'
  | '5m'
  | '15m'
  | '30m'
  | '1h'
  | '2h'
  | '4h'
  | '6h'
  | '12h'
  | '1d'
  | '3d'
  | '1w'
  | '1M';

export interface ChartStyle {
  backgroundColor: string;
  gridColor: string;
  textColor: string;
  upColor: string;
  downColor: string;
  volumeUpColor: string;
  volumeDownColor: string;
  crosshairColor: string;
  borderColor: string;
}

export interface ThemeConfig {
  name: string;
  styles: ChartStyle;
}

export interface DrawingTool {
  id: string;
  type: DrawingToolType;
  points: Point[];
  style: DrawingStyle;
  locked: boolean;
}

export type DrawingToolType =
  | 'trendline'
  | 'horizontal-line'
  | 'vertical-line'
  | 'rectangle'
  | 'circle'
  | 'ellipse'
  | 'fibonacci-retracement'
  | 'fibonacci-extension'
  | 'fibonacci-fan'
  | 'fibonacci-arc'
  | 'gann-fan'
  | 'pitchfork'
  | 'arrow'
  | 'text'
  | 'brush'
  | 'highlighter';

export interface DrawingStyle {
  color: string;
  lineWidth: number;
  lineDash: number[];
  fillColor?: string;
  opacity: number;
  fontSize?: number;
  fontFamily?: string;
}

export interface Indicator {
  id: string;
  name: string;
  type: IndicatorType;
  params: Record<string, number | string | boolean>;
  visible: boolean;
  style: IndicatorStyle;
  pane?: number;
}

export type IndicatorType =
  // Moving Averages
  | 'sma'
  | 'ema'
  | 'wma'
  | 'dema'
  | 'tema'
  | 'vwma'
  | 'smma'
  | 'hma'
  // Momentum
  | 'rsi'
  | 'macd'
  | 'stochastic'
  | 'cci'
  | 'roc'
  | 'mfi'
  | 'williams-r'
  | 'tsi'
  | 'ultimate-oscillator'
  // Volatility
  | 'bollinger-bands'
  | 'keltner-channel'
  | 'donchian-channel'
  | 'atr'
  | 'standard-deviation'
  // Volume
  | 'obv'
  | 'accumulation-distribution'
  | 'chaikin-money-flow'
  | 'volume-profile'
  | 'vwap'
  // Trend
  | 'adx'
  | 'aroon'
  | 'parabolic-sar'
  | 'ichimoku'
  | 'supertrend'
  // Custom
  | 'pivot-points'
  | 'camarilla'
  | 'fibonacci-pivot';

export interface IndicatorStyle {
  colors: string[];
  lineWidth: number;
  opacity: number;
  showLabels: boolean;
}

export interface ChartConfig {
  container: HTMLElement;
  width?: number;
  height?: number;
  timeFrame: TimeFrame;
  chartType: ChartType;
  theme?: ThemeConfig;
  enableCrosshair?: boolean;
  enableTooltip?: boolean;
  enableZoom?: boolean;
  enablePan?: boolean;
  enableDrawing?: boolean;
  autoScale?: boolean;
  logScale?: boolean;
  locale?: string;
  timezone?: string;
}

export interface ChartState {
  data: OHLCV[];
  timeRange: TimeRange;
  priceRange: PriceRange;
  zoom: number;
  offset: number;
  crosshair?: Point;
  selectedTool?: DrawingToolType;
  drawings: DrawingTool[];
  indicators: Indicator[];
}

export interface SeriesData {
  timestamp: number;
  value: number;
}

export interface Alert {
  id: string;
  price: number;
  condition: 'above' | 'below' | 'cross-above' | 'cross-below';
  message: string;
  active: boolean;
  triggered: boolean;
}

export interface OrderBookLevel {
  price: number;
  volume: number;
}

export interface OrderBook {
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: number;
}

export interface Trade {
  timestamp: number;
  price: number;
  volume: number;
  side: 'buy' | 'sell';
}
