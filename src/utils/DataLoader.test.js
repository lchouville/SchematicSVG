import { describe, it, expect, vi, beforeEach } from 'vitest';
import { loadVehicleComponent } from './DataLoader.js';

describe('DataLoader', () => {
  // Clean up mocks before each test
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('should load and parse a valid JSON file', async () => {
    // 1. ARRANGE: Prepare mock data (based on the Renault FT example)
    const mockData = {
        "id": "renault-ft",
        "name": "Renault FT",
        "type": "hull",
        "country": "france",
        "year": 1917,
        "size": [4.10, 2.14, 1.74],
        "default-color": "#000000",
        "geometry": [
            {
                "type":"polygon",
                "name":"RM-Hull-1",
                "points":[
                    [0.0,0.0,0.0],
                    [0.0,1.0,0.0],
                    [1.0,1.0,0.0],
                    [1.0,0.0,0.0]
                ]
            },
            {
                "type":"polygon",
                "name":"RM-Hull-2",
                "points":[
                    [0.0,0.0,1.0],
                    [0.0,1.0,1.0],
                    [1.0,1.0,1.0],
                    [1.0,0.0,1.0]
                ]
            }
        ],
        "components": [
            {
                "name": "turret",
                "component": "turret-ft1",
                "position": [0.5, 0.5, 1]
            },
            {
                "name": "tracks",
                "component": "tracks-ft",
                "position": [0.5, 0.1, 0]
            }
        ]
    };

    // Mock the browser's fetch API
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData
    });

    // 2. ACT: Call the function to be tested
    const result = await loadVehicleComponent('/src/data/library/hull/renault-ft.json');

    // 3. ASSERT: Verify the result
    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith('/src/data/library/hull/renault-ft.json');
  });

  it('should throw an error if the network response fails (e.g., 404)', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    });

    await expect(loadVehicleComponent('/src/data/library/hull/null.json'))
      .rejects
      .toThrow('Failed to load: 404 Not Found');
  });

  it('should throw an error if the JSON is invalid (missing required fields)', async () => {
    const invalidData = {
      name: 'Incomplete Vehicle',
      // Missing 'id', 'type', and 'geometry'
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => invalidData
    });

    await expect(loadVehicleComponent('/src/data/library/hull/invalid.json'))
      .rejects
      .toThrow('Invalid data format: missing required fields "id", "type", or "geometry".');
  });
});