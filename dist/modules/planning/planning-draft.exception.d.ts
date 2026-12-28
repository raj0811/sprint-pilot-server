import { BadGatewayException } from '@nestjs/common';
declare const messages: {
    timeout: string;
    transport: string;
    quota: string;
    rate_limit: string;
    configuration: string;
    provider_unavailable: string;
    provider_rejected: string;
    response_json: string;
    response_shape: string;
    output_limit: string;
    refusal: string;
    output_json: string;
    plan_validation: string;
    schedule_reference: string;
};
export type PlanningFailure = keyof typeof messages;
export declare class PlanningDraftException extends BadGatewayException {
    readonly publicMessage: string;
    constructor(reason: PlanningFailure);
}
export declare function providerFailure(status: number, body: unknown): {
    reason: "timeout" | "quota" | "rate_limit" | "configuration" | "provider_unavailable" | "provider_rejected";
    code: string | undefined;
    type: string | undefined;
    parameter: string | undefined;
};
export declare function networkFailureCode(error: unknown): string | undefined;
export declare function planValidationRule(error: unknown): "date_outside_parent_window" | "invalid_date_order" | "invalid_date" | "invalid_schedule_update" | "invalid_collection" | "missing_required_work" | "invalid_field" | undefined;
export {};
