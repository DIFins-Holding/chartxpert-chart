/**
 * ChartXpert AI - Event Management System
 * Handles mouse, touch, and keyboard interactions
 */

import { Point } from '../types';

export type EventCallback = (event: any) => void;

export class EventManager {
  private canvas: HTMLCanvasElement;
  private listeners: Map<string, EventCallback[]> = new Map();
  private mousePosition: Point = { x: 0, y: 0 };
  private isDragging: boolean = false;
  private dragStart: Point | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    // Mouse events
    this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
    this.canvas.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
    this.canvas.addEventListener('wheel', this.handleWheel.bind(this));
    this.canvas.addEventListener('dblclick', this.handleDoubleClick.bind(this));

    // Touch events
    this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this));
    this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this));
    this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this));

    // Keyboard events
    window.addEventListener('keydown', this.handleKeyDown.bind(this));
    window.addEventListener('keyup', this.handleKeyUp.bind(this));

    // Context menu
    this.canvas.addEventListener('contextmenu', this.handleContextMenu.bind(this));
  }

  on(event: string, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  off(event: string, callback: EventCallback): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event: string, data: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  private getMousePosition(event: MouseEvent | Touch): Point {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  private handleMouseDown(event: MouseEvent): void {
    this.mousePosition = this.getMousePosition(event);
    this.isDragging = true;
    this.dragStart = this.mousePosition;

    this.emit('mousedown', {
      position: this.mousePosition,
      button: event.button,
      shiftKey: event.shiftKey,
      ctrlKey: event.ctrlKey,
      altKey: event.altKey,
    });
  }

  private handleMouseMove(event: MouseEvent): void {
    this.mousePosition = this.getMousePosition(event);

    if (this.isDragging && this.dragStart) {
      const delta = {
        x: this.mousePosition.x - this.dragStart.x,
        y: this.mousePosition.y - this.dragStart.y,
      };

      this.emit('drag', {
        position: this.mousePosition,
        delta,
        start: this.dragStart,
      });

      this.dragStart = this.mousePosition;
    } else {
      this.emit('mousemove', {
        position: this.mousePosition,
      });
    }
  }

  private handleMouseUp(event: MouseEvent): void {
    this.mousePosition = this.getMousePosition(event);

    if (this.isDragging) {
      this.emit('dragend', {
        position: this.mousePosition,
      });
    }

    this.emit('mouseup', {
      position: this.mousePosition,
      button: event.button,
    });

    this.isDragging = false;
    this.dragStart = null;
  }

  private handleMouseLeave(event: MouseEvent): void {
    if (this.isDragging) {
      this.handleMouseUp(event);
    }
    this.emit('mouseleave', {});
  }

  private handleWheel(event: WheelEvent): void {
    event.preventDefault();
    this.mousePosition = this.getMousePosition(event);

    this.emit('wheel', {
      position: this.mousePosition,
      delta: event.deltaY,
      ctrlKey: event.ctrlKey,
    });
  }

  private handleDoubleClick(event: MouseEvent): void {
    this.mousePosition = this.getMousePosition(event);

    this.emit('dblclick', {
      position: this.mousePosition,
    });
  }

  private handleTouchStart(event: TouchEvent): void {
    event.preventDefault();
    if (event.touches.length === 1) {
      const touch = event.touches[0];
      this.mousePosition = this.getMousePosition(touch);
      this.isDragging = true;
      this.dragStart = this.mousePosition;

      this.emit('touchstart', {
        position: this.mousePosition,
        touches: event.touches.length,
      });
    } else if (event.touches.length === 2) {
      // Pinch to zoom
      const touch1 = this.getMousePosition(event.touches[0]);
      const touch2 = this.getMousePosition(event.touches[1]);
      const distance = Math.sqrt(
        Math.pow(touch2.x - touch1.x, 2) + Math.pow(touch2.y - touch1.y, 2)
      );

      this.emit('pinchstart', { distance });
    }
  }

  private handleTouchMove(event: TouchEvent): void {
    event.preventDefault();
    if (event.touches.length === 1) {
      const touch = event.touches[0];
      this.mousePosition = this.getMousePosition(touch);

      if (this.isDragging && this.dragStart) {
        const delta = {
          x: this.mousePosition.x - this.dragStart.x,
          y: this.mousePosition.y - this.dragStart.y,
        };

        this.emit('drag', {
          position: this.mousePosition,
          delta,
          start: this.dragStart,
        });

        this.dragStart = this.mousePosition;
      }
    } else if (event.touches.length === 2) {
      const touch1 = this.getMousePosition(event.touches[0]);
      const touch2 = this.getMousePosition(event.touches[1]);
      const distance = Math.sqrt(
        Math.pow(touch2.x - touch1.x, 2) + Math.pow(touch2.y - touch1.y, 2)
      );

      this.emit('pinchmove', { distance });
    }
  }

  private handleTouchEnd(event: TouchEvent): void {
    event.preventDefault();

    this.emit('touchend', {
      touches: event.touches.length,
    });

    this.isDragging = false;
    this.dragStart = null;
  }

  private handleKeyDown(event: KeyboardEvent): void {
    this.emit('keydown', {
      key: event.key,
      code: event.code,
      ctrlKey: event.ctrlKey,
      shiftKey: event.shiftKey,
      altKey: event.altKey,
    });
  }

  private handleKeyUp(event: KeyboardEvent): void {
    this.emit('keyup', {
      key: event.key,
      code: event.code,
    });
  }

  private handleContextMenu(event: MouseEvent): void {
    event.preventDefault();
    this.mousePosition = this.getMousePosition(event);

    this.emit('contextmenu', {
      position: this.mousePosition,
    });
  }

  getMousePosition(): Point {
    return this.mousePosition;
  }

  destroy(): void {
    // Remove all event listeners
    this.listeners.clear();
  }
}
