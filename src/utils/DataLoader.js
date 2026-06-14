/**
 * Loads vehicle component data from a JSON URL.
 * Validates the basic structure of the data.
 * 
 * @param {string} url - The URL of the JSON file.
 * @returns {Promise<Object>} The validated component data.
 * @throws {Error} If the network request fails or the data schema is invalid.
 */
export async function loadVehicleComponent(url) {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to load: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Basic schema validation
    if (!data.id || !data.type || !Array.isArray(data.geometry)) {
      throw new Error('Invalid data format: missing required fields "id", "type", or "geometry".');
    }

    return data;
  } catch (error) {
    // Rethrow the error so the caller (or test) can catch it
    throw new Error(error.message);
  }
}