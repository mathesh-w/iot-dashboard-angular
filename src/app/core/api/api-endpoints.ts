export const API_ENDPOINTS = {
    health: {
        check: '/health',
        database: '/health/database'
    },

    readings: {
        list: '/reading-list',
        all: '/readings',
        latest: '/readings/latest',
        stats: '/readings/stats',
        bySensor: '/readings/sensor',
        byType: '/readings/type'
    },

    sensors: {
        list: '/sensors',
        single: '/sensor',
        types: '/sensor-types',
        readings: '/sensor/readings',
        stats: '/sensor/stats'
    },

    user: {
        login: '/login',
        logout: '/logout',
        createUser: '/create-user',
    }
} as const;