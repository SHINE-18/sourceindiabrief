"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent, type AnalyticsEventName } from "@/lib/analytics/events";

export function TrackEventOnMount({
  event,
  props,
}: {
  event: AnalyticsEventName;
  props?: Record<string, string | number>;
}) {
  useEffect(() => {
    trackAnalyticsEvent(event, props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  return null;
}

