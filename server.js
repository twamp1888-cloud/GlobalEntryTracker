// server.js - Node.js/Express backend for Global Entry Tracker
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins (adjust for production)
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// TTP API base URL
const TTP_API_BASE = 'https://ttp.cbp.dhs.gov/schedulerapi';

// Cache for locations (refresh every 24 hours)
let locationsCache = null;
let locationsCacheTime = null;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Get all Global Entry enrollment centers
 */
app.get('/api/locations', async (req, res) => {
    try {
        // Return cached data if available and fresh
        if (locationsCache && locationsCacheTime && 
            (Date.now() - locationsCacheTime < CACHE_DURATION)) {
            return res.json(locationsCache);
        }

        const response = await axios.get(`${TTP_API_BASE}/locations/`, {
            params: {
                temporary: false,
                inviteOnly: false,
                operational: true,
                serviceName: 'Global Entry'
            },
            timeout: 10000
        });

        locationsCache = response.data;
        locationsCacheTime = Date.now();

        res.json(response.data);
    } catch (error) {
        console.error('Error fetching locations:', error.message);
        res.status(500).json({ 
            error: 'Failed to fetch locations',
            message: error.message 
        });
    }
});

/**
 * Get available appointment slots for a specific location
 */
app.get('/api/appointments/:locationId', async (req, res) => {
    try {
        const { locationId } = req.params;
        const limit = req.query.limit || 5;

        const response = await axios.get(`${TTP_API_BASE}/slots`, {
            params: {
                orderBy: 'soonest',
                limit: parseInt(limit),
                locationId: locationId,
                minimum: 1
            },
            timeout: 10000
        });

        res.json({
            locationId: locationId,
            slots: response.data,
            count: response.data.length,
            checkedAt: new Date().toISOString()
        });
    } catch (error) {
        console.error(`Error fetching appointments for location ${req.params.locationId}:`, error.message);
        res.status(500).json({ 
            error: 'Failed to fetch appointments',
            message: error.message,
            locationId: req.params.locationId
        });
    }
});

/**
 * Get slot availability for a location
 */
app.get('/api/availability/:locationId', async (req, res) => {
    try {
        const { locationId } = req.params;

        const response = await axios.get(`${TTP_API_BASE}/slot-availability`, {
            params: {
                locationId: locationId
            },
            timeout: 10000
        });

        res.json(response.data);
    } catch (error) {
        console.error(`Error fetching availability for location ${req.params.locationId}:`, error.message);
        res.status(500).json({ 
            error: 'Failed to fetch availability',
            message: error.message 
        });
    }
});

/**
 * Check multiple locations at once
 */
app.post('/api/appointments/batch', async (req, res) => {
    try {
        const { locationIds } = req.body;

        if (!Array.isArray(locationIds) || locationIds.length === 0) {
            return res.status(400).json({ error: 'locationIds must be a non-empty array' });
        }

        if (locationIds.length > 10) {
            return res.status(400).json({ error: 'Maximum 10 locations per batch request' });
        }

        const results = await Promise.allSettled(
            locationIds.map(async (locationId) => {
                const response = await axios.get(`${TTP_API_BASE}/slots`, {
                    params: {
                        orderBy: 'soonest',
                        limit: 5,
                        locationId: locationId,
                        minimum: 1
                    },
                    timeout: 10000
                });

                return {
                    locationId,
                    slots: response.data,
                    count: response.data.length
                };
            })
        );

        const processed = results.map((result, index) => {
            if (result.status === 'fulfilled') {
                return result.value;
            } else {
                return {
                    locationId: locationIds[index],
                    error: result.reason.message,
                    slots: [],
                    count: 0
                };
            }
        });

        res.json({
            results: processed,
            checkedAt: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error in batch request:', error.message);
        res.status(500).json({ 
            error: 'Failed to process batch request',
            message: error.message 
        });
    }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

/**
 * Serve the frontend
 */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║     Global Entry Appointment Tracker - Server Running     ║
╚═══════════════════════════════════════════════════════════╝

🚀 Server started on port ${PORT}
📍 Local:  http://localhost:${PORT}
🌐 API:    http://localhost:${PORT}/api

Available endpoints:
  GET  /api/locations              - Get all enrollment centers
  GET  /api/appointments/:id       - Get appointments for location
  POST /api/appointments/batch     - Check multiple locations
  GET  /api/health                 - Health check

Press Ctrl+C to stop
    `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\nSIGINT received, shutting down gracefully...');
    process.exit(0);
});
