/**
 * ChartXpert AI - Main Chart Class
 * Professional charting library superior to TradingView
 */

import { ChartConfig, OHLCV, ChartType, Indicator, Alert, ThemeConfig } from './types';
import { Renderer } from './core/Renderer';
import { DataManager } from './core/DataManager';
import { TimeScale } from './core/TimeScale';
import { PriceScale } from './core/PriceScale';
import { EventManager } from './core/EventManager';
import { DrawingToolManager } from './tools/DrawingTools';
import { CandlestickSeries } from './series/CandlestickSeries';
import { LineSeries } from './series/LineSeries';
import { AreaSeries } from './series/AreaSeries';
import { HeikinAshiSeries } from './series/HeikinAshiSeries';
import { IndicatorCalculator } from './indicators/IndicatorCalculator';

export class ChartXpert {
  private config: ChartConfig;
  private canvas: HTMLCanvasElement;
  private renderer: Renderer;
  private dataManager: DataManager;
  private timeScale: TimeScale;
  private priceScale: PriceScale;
  private eventManager: EventManager;
  private drawingToolManager: DrawingToolManager;

  private candlestickSeries: CandlestickSeries;
  private lineSeries: LineSeries;
  private areaSeries: AreaSeries;
  private heikinAshiSeries: HeikinAshiSeries;

  private indicators: Indicator[] = [];
  private alerts: Alert[] = [];

  private animationFrameId: number | null = null;
  private isRendering: boolean = false;

  constructor(config: ChartConfig) {
    this.config = this.mergeConfig(config);
    this.canvas = this.createCanvas();
    this.renderer = new Renderer(this.canvas);
    this.dataManager = new DataManager();

    const width = this.config.width || this.config.container.clientWidth;
    const height = this.config.height || this.config.container.clientHeight;

    this.timeScale = new TimeScale(width, { start: 0, end: 1000 });
    this.priceScale = new PriceScale(height * 0.8, { min: 0, max: 100 });

    this.eventManager = new EventManager(this.canvas);
    this.drawingToolManager = new DrawingToolManager();

    this.candlestickSeries = new CandlestickSeries();
    this.lineSeries = new LineSeries();
    this.areaSeries = new AreaSeries();
    this.heikinAshiSeries = new HeikinAshiSeries();

    this.setupEventHandlers();
    this.startRendering();
  }

  private mergeConfig(config: ChartConfig): ChartConfig {
    return {
      ...config,
      enableCrosshair: config.enableCrosshair ?? true,
      enableTooltip: config.enableTooltip ?? true,
      enableZoom: config.enableZoom ?? true,
      enablePan: config.enablePan ?? true,
      enableDrawing: config.enableDrawing ?? true,
      autoScale: config.autoScale ?? true,
      logScale: config.logScale ?? false,
      locale: config.locale ?? 'en-US',
      timezone: config.timezone ?? 'UTC',
    };
  }

  private createCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    const width = this.config.width || this.config.container.clientWidth;
    const height = this.config.height || this.config.container.clientHeight;

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    this.config.container.appendChild(canvas);
    return canvas;
  }

  private setupEventHandlers(): void {
    if (this.config.enableZoom) {
      this.eventManager.on('wheel', (event) => {
        const zoomFactor = event.delta > 0 ? 0.9 : 1.1;
        this.timeScale.zoom(zoomFactor, event.position.x);
        this.render();
      });
    }

    if (this.config.enablePan) {
      this.eventManager.on('drag', (event) => {
        if (event.delta.x !== 0) {
          this.timeScale.pan(event.delta.x);
        }
        if (event.delta.y !== 0) {
          this.priceScale.pan(event.delta.y);
        }
        this.render();
      });
    }

    if (this.config.enableCrosshair) {
      this.eventManager.on('mousemove', (event) => {
        this.render();
        this.renderCrosshair(event.position);
      });

      this.eventManager.on('mouseleave', () => {
        this.render();
      });
    }

    if (this.config.enableDrawing) {
      this.eventManager.on('mousedown', (event) => {
        if (event.button === 0) {
          this.drawingToolManager.startDrawing(event.position);
        }
      });

      this.eventManager.on('mousemove', (event) => {
        this.drawingToolManager.updateDrawing(event.position);
      });

      this.eventManager.on('mouseup', (event) => {
        if (event.button === 0) {
          this.drawingToolManager.finishDrawing();
        }
      });
    }

    // Keyboard shortcuts
    this.eventManager.on('keydown', (event) => {
      if (event.key === 'Escape') {
        this.drawingToolManager.cancelDrawing();
        this.drawingToolManager.setSelectedTool(null);
      }
    });

    // Window resize
    window.addEventListener('resize', () => {
      this.resize();
    });
  }

  setData(data: OHLCV[]): void {
    this.dataManager.setData(data);
    this.updateTimeRange();
    this.updatePriceRange();
    this.render();
  }

  addData(candle: OHLCV): void {
    this.dataManager.addData(candle);
    this.updateTimeRange();
    this.updatePriceRange();
    this.render();
  }

  updateLastCandle(candle: OHLCV): void {
    this.dataManager.updateLastCandle(candle);
    this.updatePriceRange();
    this.render();
  }

  private updateTimeRange(): void {
    const data = this.dataManager.getData();
    if (data.length === 0) return;

    const visibleBars = this.timeScale.getVisibleBars();
    const start = Math.max(0, data.length - visibleBars);
    const end = data.length - 1;

    if (start < data.length && end < data.length) {
      this.timeScale.setVisibleRange({
        start: data[start].timestamp,
        end: data[end].timestamp,
      });
    }
  }

  private updatePriceRange(): void {
    if (!this.config.autoScale) return;

    const visibleData = this.dataManager.getData();
    if (visibleData.length === 0) return;

    const priceRange = this.dataManager.getPriceRange({
      start: visibleData[0].timestamp,
      end: visibleData[visibleData.length - 1].timestamp,
    });

    this.priceScale.autoRange(priceRange);
  }

  setChartType(type: ChartType): void {
    this.config.chartType = type;
    this.render();
  }

  addIndicator(indicator: Indicator): void {
    this.indicators.push(indicator);
    this.render();
  }

  removeIndicator(id: string): void {
    this.indicators = this.indicators.filter((i) => i.id !== id);
    this.render();
  }

  addAlert(alert: Alert): void {
    this.alerts.push(alert);
  }

  removeAlert(id: string): void {
    this.alerts = this.alerts.filter((a) => a.id !== id);
  }

  setTheme(theme: ThemeConfig): void {
    this.config.theme = theme;
    this.render();
  }

  private startRendering(): void {
    if (this.isRendering) return;
    this.isRendering = true;
    this.render();
  }

  private render(): void {
    if (!this.isRendering) return;

    // Clear canvas
    const theme = this.config.theme?.styles || this.getDefaultTheme();
    this.renderer.fillRect(
      { x: 0, y: 0, width: this.canvas.width, height: this.canvas.height },
      theme.backgroundColor
    );

    // Get visible data
    const allData = this.dataManager.getData();
    if (allData.length === 0) return;

    // Render grid
    this.renderGrid(theme);

    // Render main series
    this.renderSeries(allData);

    // Render indicators
    this.renderIndicators(allData);

    // Render drawings
    this.drawingToolManager.render(this.renderer, this.timeScale, this.priceScale);

    // Render axes
    this.renderAxes(theme);
  }

  private renderGrid(theme: any): void {
    const width = this.canvas.width;
    const height = this.canvas.height * 0.8;

    // Vertical grid lines
    const timeLabels = this.timeScale.getTimeLabels(10);
    for (const label of timeLabels) {
      this.renderer.drawLine(
        { x: label.x, y: 0 },
        { x: label.x, y: height },
        theme.gridColor,
        1,
        [2, 2]
      );
    }

    // Horizontal grid lines
    const priceLabels = this.priceScale.getPriceLabels(10);
    for (const label of priceLabels) {
      this.renderer.drawLine(
        { x: 0, y: label.y },
        { x: width, y: label.y },
        theme.gridColor,
        1,
        [2, 2]
      );
    }
  }

  private renderSeries(data: OHLCV[]): void {
    switch (this.config.chartType) {
      case 'candlestick':
        this.candlestickSeries.render(this.renderer, data, this.timeScale, this.priceScale);
        break;
      case 'line':
        this.lineSeries.render(this.renderer, data, this.timeScale, this.priceScale);
        break;
      case 'area':
        this.areaSeries.render(this.renderer, data, this.timeScale, this.priceScale);
        break;
      case 'heikin-ashi':
        this.heikinAshiSeries.render(this.renderer, data, this.timeScale, this.priceScale);
        break;
    }
  }

  private renderIndicators(data: OHLCV[]): void {
    const closePrices = data.map((c) => c.close);

    for (const indicator of this.indicators) {
      if (!indicator.visible) continue;

      let values: number[] | any = [];

      switch (indicator.type) {
        case 'sma':
          values = IndicatorCalculator.SMA(closePrices, indicator.params.period as number);
          break;
        case 'ema':
          values = IndicatorCalculator.EMA(closePrices, indicator.params.period as number);
          break;
        case 'rsi':
          values = IndicatorCalculator.RSI(closePrices, indicator.params.period as number);
          break;
        case 'macd':
          values = IndicatorCalculator.MACD(closePrices);
          break;
        case 'bollinger-bands':
          values = IndicatorCalculator.BollingerBands(closePrices);
          break;
      }

      this.renderIndicatorValues(values, indicator);
    }
  }

  private renderIndicatorValues(values: any, indicator: Indicator): void {
    if (Array.isArray(values)) {
      const totalBarWidth = this.timeScale.getTotalBarWidth();
      const points = values
        .map((value, i) => ({
          x: i * totalBarWidth + this.timeScale.getBarWidth() / 2,
          y: this.priceScale.priceToY(value),
        }))
        .filter((p) => !isNaN(p.y));

      if (points.length > 0) {
        this.renderer.drawPath(points, indicator.style.colors[0], 2, false);
      }
    }
  }

  private renderAxes(theme: any): void {
    const width = this.canvas.width;
    const height = this.canvas.height;
    const chartHeight = height * 0.8;

    // Time axis
    const timeLabels = this.timeScale.getTimeLabels(10);
    for (const label of timeLabels) {
      this.renderer.drawText(
        label.label,
        { x: label.x, y: chartHeight + 5 },
        theme.textColor,
        10,
        'Arial',
        'center'
      );
    }

    // Price axis
    const priceLabels = this.priceScale.getPriceLabels(10);
    for (const label of priceLabels) {
      this.renderer.drawText(
        label.label,
        { x: width - 60, y: label.y },
        theme.textColor,
        10,
        'Arial',
        'left'
      );
    }
  }

  private renderCrosshair(position: { x: number; y: number }): void {
    const theme = this.config.theme?.styles || this.getDefaultTheme();
    const width = this.canvas.width;
    const height = this.canvas.height * 0.8;

    this.renderer.drawLine(
      { x: position.x, y: 0 },
      { x: position.x, y: height },
      theme.crosshairColor,
      1
    );

    this.renderer.drawLine(
      { x: 0, y: position.y },
      { x: width, y: position.y },
      theme.crosshairColor,
      1
    );
  }

  private getDefaultTheme() {
    return {
      backgroundColor: '#1a1a1a',
      gridColor: '#2a2a2a',
      textColor: '#ffffff',
      upColor: '#26a69a',
      downColor: '#ef5350',
      volumeUpColor: 'rgba(38, 166, 154, 0.5)',
      volumeDownColor: 'rgba(239, 83, 80, 0.5)',
      crosshairColor: '#888888',
      borderColor: '#333333',
    };
  }

  resize(width?: number, height?: number): void {
    const newWidth = width || this.config.container.clientWidth;
    const newHeight = height || this.config.container.clientHeight;

    this.canvas.width = newWidth;
    this.canvas.height = newHeight;
    this.canvas.style.width = `${newWidth}px`;
    this.canvas.style.height = `${newHeight}px`;

    this.renderer.resize(newWidth, newHeight);
    this.timeScale.setWidth(newWidth);
    this.priceScale.setHeight(newHeight * 0.8);

    this.render();
  }

  destroy(): void {
    this.isRendering = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.eventManager.destroy();
    this.config.container.removeChild(this.canvas);
  }
}
