// Services content types
export interface ServiceDetails {
    lead: string;
    itemsTitle?: string;
    items: string[];
    note?: string;
    btn?: string;
}

export interface ServiceItem {
    title: string;
    text: string;
    details?: ServiceDetails;
}