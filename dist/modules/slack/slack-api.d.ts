import { BadGatewayException } from '@nestjs/common';
export declare const slackScopes: string[];
export declare class SlackApiError extends BadGatewayException {
    readonly transient: boolean;
    readonly retryAfterMs?: number | undefined;
    readonly errorCode?: string | undefined;
    readonly method?: string | undefined;
    readonly providerStatus?: number | undefined;
    constructor(transient: boolean, retryAfterMs?: number | undefined, errorCode?: string | undefined, method?: string | undefined, providerStatus?: number | undefined);
}
export declare function slackRequest<T>(method: string, token: string | undefined, body: URLSearchParams | Record<string, unknown>): Promise<T & {
    ok?: boolean;
    error?: string;
}>;
export type SlackChannel = {
    id: string;
    name: string;
    is_channel?: boolean;
    is_group?: boolean;
    is_member?: boolean;
    is_archived?: boolean;
    is_ext_shared?: boolean;
};
export declare function canPostToChannel(channel: SlackChannel): boolean;
export declare function getSlackChannel(token: string, id: string): Promise<SlackChannel | undefined>;
export declare function slackDiagnostic(error: unknown): {
    method?: undefined;
    providerStatus?: undefined;
    providerCode?: undefined;
} | {
    method: string | undefined;
    providerStatus: number | undefined;
    providerCode: string | undefined;
};
export declare function lookupSlackUser(token: string, teamId: string, email: string): Promise<string | undefined>;
export declare function openSlackDirectMessage(token: string, userId: string): Promise<string>;
