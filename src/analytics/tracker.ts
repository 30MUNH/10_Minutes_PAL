import { AnalyticsEvent, AnalyticsEventName } from '../types/analytics';

export class AnalyticsTracker {
  private events: AnalyticsEvent[] = [];

  public track(name: AnalyticsEventName, properties: Record<string, unknown> = {}): AnalyticsEvent {
    const event: AnalyticsEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      name,
      timestamp: Date.now(),
      properties,
    };
    this.events.push(event);
    return event;
  }

  public getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  public clear(): void {
    this.events = [];
  }
}

export const analyticsTracker = new AnalyticsTracker();
