import type { SensorType } from './reading.model.js';

export interface Sensor {
    sensorId: string;
    sensorType: SensorType;
    name?: string;
    isActive?: boolean;
}