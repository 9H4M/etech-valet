import { PricingType } from "../enums/pricing.enum";

export type PricingRule = {
    valetPricingType: PricingType;
    valetValue: number;
    valetMaxValue: number;

    parkingPricingType: PricingType;
    parkingValue: number;
    parkingMaxValue: number;

    freeMinutes: number;
};
