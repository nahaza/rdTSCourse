export const MessageEnum = {
    SUCCESS: 'SUCCESS',
    NOT_FOUND: 'NOT_FOUND'
} as const;

export type MessageDto = (typeof MessageEnum)[keyof typeof MessageEnum] | string;
