export type SensorType =
    | 'flow'
    | 'level'
    | 'quality'
    | 'pressure';

export interface Reading {
    sensorId: string;
    sensorType: SensorType;
    value: number;
    timestamp: string;
}