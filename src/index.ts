/**
 * ChartXpert AI - Advanced Charting Library
 * Superior to TradingView - Built for ChartXpert AI Platform
 *
 * @author ChartXpert AI Team
 * @version 1.0.0
 * @license MIT
 */

// Main Chart Class
export { ChartXpert } from './ChartXpert';

// Core Components
export { Renderer } from './core/Renderer';
export { DataManager } from './core/DataManager';
export { TimeScale } from './core/TimeScale';
export { PriceScale } from './core/PriceScale';
export { EventManager } from './core/EventManager';

// Chart Series
export { CandlestickSeries } from './series/CandlestickSeries';
export { LineSeries } from './series/LineSeries';
export { AreaSeries } from './series/AreaSeries';
export { HeikinAshiSeries } from './series/HeikinAshiSeries';

// Indicators
export { IndicatorCalculator } from './indicators/IndicatorCalculator';

// Drawing Tools
export { DrawingToolManager } from './tools/DrawingTools';

// Themes
export * from './themes';

// Types
export * from './types';

// Version
export const VERSION = '1.0.0';
