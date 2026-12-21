
"use client";

import { createContext, useContext } from "react";

export const timelineMessages = {
    label: "Timeline",
    hint: "Use the left and right arrow keys to move between events.",
};

type TimelineMessageKey = keyof typeof timelineMessages;

type TimelineContextValue = {
    locale: string;
    messages: typeof timelineMessages;
};

const TimelineContext = createContext<TimelineContextValue>({
    locale: "en",
    messages: timelineMessages,
});

export function useLocale() {
    return useContext(TimelineContext).locale;
}

export function useMessages() {
    const { messages } = useContext(TimelineContext);

    return (key: TimelineMessageKey) => messages[key];
}
