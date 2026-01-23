/**
 * ChartXpert AI - Advanced Drawing Tools
 * Professional technical analysis drawing tools
 */

import { Point, DrawingTool, DrawingToolType, DrawingStyle } from '../types';
import { Renderer } from '../core/Renderer';
import { TimeScale } from '../core/TimeScale';
import { PriceScale } from '../core/PriceScale';

export class DrawingToolManager {
  private drawings: DrawingTool[] = [];
  private activeDrawing: DrawingTool | null = null;
  private selectedTool: DrawingToolType | null = null;

  addDrawing(drawing: DrawingTool): void {
    this.drawings.push(drawing);
  }

  removeDrawing(id: string): void {
    this.drawings = this.drawings.filter((d) => d.id !== id);
  }

  getDrawing(id: string): DrawingTool | undefined {
    return this.drawings.find((d) => d.id === id);
  }

  getAllDrawings(): DrawingTool[] {
    return this.drawings;
  }

  setSelectedTool(tool: DrawingToolType | null): void {
    this.selectedTool = tool;
  }

  getSelectedTool(): DrawingToolType | null {
    return this.selectedTool;
  }

  startDrawing(point: Point): void {
    if (!this.selectedTool) return;

    this.activeDrawing = {
      id: this.generateId(),
      type: this.selectedTool,
      points: [point],
      style: this.getDefaultStyle(),
      locked: false,
    };
  }

  updateDrawing(point: Point): void {
    if (!this.activeDrawing) return;

    if (this.activeDrawing.points.length === 1) {
      this.activeDrawing.points.push(point);
    } else {
      this.activeDrawing.points[this.activeDrawing.points.length - 1] = point;
    }
  }

  finishDrawing(): void {
    if (this.activeDrawing) {
      this.addDrawing(this.activeDrawing);
      this.activeDrawing = null;
    }
  }

  cancelDrawing(): void {
    this.activeDrawing = null;
  }

  private generateId(): string {
    return `drawing_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getDefaultStyle(): DrawingStyle {
    return {
      color: '#2196F3',
      lineWidth: 2,
      lineDash: [],
      opacity: 1,
      fontSize: 14,
      fontFamily: 'Arial',
    };
  }

  render(renderer: Renderer, timeScale: TimeScale, priceScale: PriceScale): void {
    // Render all completed drawings
    for (const drawing of this.drawings) {
      this.renderDrawing(renderer, drawing, timeScale, priceScale);
    }

    // Render active drawing
    if (this.activeDrawing) {
      this.renderDrawing(renderer, this.activeDrawing, timeScale, priceScale);
    }
  }

  private renderDrawing(
    renderer: Renderer,
    drawing: DrawingTool,
    timeScale: TimeScale,
    priceScale: PriceScale
  ): void {
    renderer.save();
    renderer.setGlobalAlpha(drawing.style.opacity);

    switch (drawing.type) {
      case 'trendline':
        this.renderTrendline(renderer, drawing);
        break;
      case 'horizontal-line':
        this.renderHorizontalLine(renderer, drawing);
        break;
      case 'vertical-line':
        this.renderVerticalLine(renderer, drawing);
        break;
      case 'rectangle':
        this.renderRectangle(renderer, drawing);
        break;
      case 'circle':
        this.renderCircle(renderer, drawing);
        break;
      case 'fibonacci-retracement':
        this.renderFibonacciRetracement(renderer, drawing);
        break;
      case 'fibonacci-extension':
        this.renderFibonacciExtension(renderer, drawing);
        break;
      case 'arrow':
        this.renderArrow(renderer, drawing);
        break;
      case 'text':
        this.renderText(renderer, drawing);
        break;
    }

    renderer.restore();
  }

  private renderTrendline(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 2) return;
    renderer.drawLine(
      drawing.points[0],
      drawing.points[1],
      drawing.style.color,
      drawing.style.lineWidth,
      drawing.style.lineDash
    );
  }

  private renderHorizontalLine(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 1) return;
    const y = drawing.points[0].y;
    renderer.drawLine(
      { x: 0, y },
      { x: 10000, y },
      drawing.style.color,
      drawing.style.lineWidth,
      drawing.style.lineDash
    );
  }

  private renderVerticalLine(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 1) return;
    const x = drawing.points[0].x;
    renderer.drawLine(
      { x, y: 0 },
      { x, y: 10000 },
      drawing.style.color,
      drawing.style.lineWidth,
      drawing.style.lineDash
    );
  }

  private renderRectangle(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 2) return;
    const p1 = drawing.points[0];
    const p2 = drawing.points[1];

    renderer.strokeRect(
      {
        x: Math.min(p1.x, p2.x),
        y: Math.min(p1.y, p2.y),
        width: Math.abs(p2.x - p1.x),
        height: Math.abs(p2.y - p1.y),
      },
      drawing.style.color,
      drawing.style.lineWidth
    );
  }

  private renderCircle(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 2) return;
    const center = drawing.points[0];
    const edge = drawing.points[1];
    const radius = Math.sqrt(
      Math.pow(edge.x - center.x, 2) + Math.pow(edge.y - center.y, 2)
    );

    renderer.drawCircle(center, radius, drawing.style.color, false);
  }

  private renderFibonacciRetracement(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 2) return;

    const p1 = drawing.points[0];
    const p2 = drawing.points[1];
    const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];

    for (const level of levels) {
      const y = p1.y + (p2.y - p1.y) * level;
      renderer.drawLine(
        { x: Math.min(p1.x, p2.x) - 50, y },
        { x: Math.max(p1.x, p2.x) + 50, y },
        drawing.style.color,
        1,
        [5, 5]
      );

      // Draw level label
      renderer.drawText(
        `${(level * 100).toFixed(1)}%`,
        { x: Math.max(p1.x, p2.x) + 60, y: y - 5 },
        drawing.style.color,
        12
      );
    }
  }

  private renderFibonacciExtension(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 3) return;

    const p1 = drawing.points[0];
    const p2 = drawing.points[1];
    const p3 = drawing.points[2];
    const range = Math.abs(p2.y - p1.y);
    const levels = [0, 0.618, 1, 1.618, 2.618, 4.236];

    for (const level of levels) {
      const y = p3.y + range * level * (p2.y > p1.y ? 1 : -1);
      renderer.drawLine(
        { x: Math.min(p1.x, p2.x, p3.x) - 50, y },
        { x: Math.max(p1.x, p2.x, p3.x) + 50, y },
        drawing.style.color,
        1,
        [5, 5]
      );

      renderer.drawText(
        `${(level * 100).toFixed(1)}%`,
        { x: Math.max(p1.x, p2.x, p3.x) + 60, y: y - 5 },
        drawing.style.color,
        12
      );
    }
  }

  private renderArrow(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 2) return;

    const p1 = drawing.points[0];
    const p2 = drawing.points[1];

    // Draw line
    renderer.drawLine(p1, p2, drawing.style.color, drawing.style.lineWidth);

    // Draw arrowhead
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const arrowLength = 15;
    const arrowAngle = Math.PI / 6;

    const arrowPoint1 = {
      x: p2.x - arrowLength * Math.cos(angle - arrowAngle),
      y: p2.y - arrowLength * Math.sin(angle - arrowAngle),
    };

    const arrowPoint2 = {
      x: p2.x - arrowLength * Math.cos(angle + arrowAngle),
      y: p2.y - arrowLength * Math.sin(angle + arrowAngle),
    };

    renderer.drawPath([arrowPoint1, p2, arrowPoint2], drawing.style.color, drawing.style.lineWidth, false);
  }

  private renderText(renderer: Renderer, drawing: DrawingTool): void {
    if (drawing.points.length < 1) return;
    // Text would be stored in a custom property, for now just placeholder
    renderer.drawText(
      'Text',
      drawing.points[0],
      drawing.style.color,
      drawing.style.fontSize || 14,
      drawing.style.fontFamily || 'Arial'
    );
  }
}
