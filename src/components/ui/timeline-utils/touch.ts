
export const TOUCH_GESTURE_CLASS = "touch-pan-y";

export function capturePointer(
    element: HTMLElement,
    pointerId: number
) {
    if (element.setPointerCapture) {
        element.setPointerCapture(pointerId);
    }
}

export function releasePointer(
    element: HTMLElement,
    pointerId: number
) {
    if (
        element.hasPointerCapture &&
        element.hasPointerCapture(pointerId)
    ) {
        element.releasePointerCapture(pointerId);
    }
}
