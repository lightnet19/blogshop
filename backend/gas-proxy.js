/**
 * Google Apps Script Proxy untuk API Ongkir Multi-Kurir (BinderByte/Komerce)
 * Versi: 1.1.0
 * 
 * SETUP:
 * 1. Buat property di File -> Project Settings -> Script Properties:
 *    - ONGKIR_API_KEY: (API Key BinderByte atau Komerce Anda)
 *    - ONGKIR_PROVIDER: 'binderbyte' (default) atau 'komerce'
 *    - ORIGIN_CITY: (Nama kota/kabupaten asal, contoh: "Jember")
 * 2. Deploy sebagai Web App -> Execute as: Me -> Who has access: Anyone
 */

function doGet(e) {
  const action = e.parameter.action;
  
  try {
    if (!action) {
      return createJsonResponse({ status: "error", message: "Missing action parameter" });
    }
    
    if (action === "getProvinces") {
      return getProvinces();
    } 
    
    if (action === "getCities") {
      const provinceId = e.parameter.provinceId;
      if (!provinceId) return createJsonResponse({ status: "error", message: "Missing provinceId" });
      return getCities(provinceId);
    }
    
    if (action === "getCost") {
      const destination = e.parameter.destination; // id atau nama kota tujuan
      const weight = e.parameter.weight || 1000;
      const courier = e.parameter.courier; // misal: jne, sicepat, jnt
      
      if (!destination || !courier) {
        return createJsonResponse({ status: "error", message: "Missing destination or courier" });
      }
      
      return getCost(destination, weight, courier);
    }
    
    return createJsonResponse({ status: "error", message: "Invalid action" });
    
  } catch (error) {
    return createJsonResponse({ status: "error", message: error.toString() });
  }
}

/**
 * Mendapatkan daftar provinsi dengan Caching (TTL 6 jam)
 */
function getProvinces() {
  const cache = CacheService.getScriptCache();
  const cachedData = cache.get("provinces");
  
  if (cachedData) {
    return createJsonResponse({ status: "success", source: "cache", data: JSON.parse(cachedData) });
  }
  
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty("ONGKIR_API_KEY");
  const provider = props.getProperty("ONGKIR_PROVIDER") || "binderbyte";
  
  let url = "";
  if (provider === "binderbyte") {
    url = `https://api.binderbyte.com/v1/provinsi?api_key=${apiKey}`;
  } else {
    // Komerce API format
    url = `https://api.komerce.id/v1/destination/province`;
  }
  
  const response = UrlFetchApp.fetch(url, getFetchOptions(provider, apiKey, "GET"));
  const data = normalizeResponse(provider, "provinces", JSON.parse(response.getContentText()));
  
  // Cache selama 6 jam (21600 detik)
  cache.put("provinces", JSON.stringify(data), 21600);
  
  return createJsonResponse({ status: "success", source: "api", data: data });
}

/**
 * Mendapatkan daftar kota berdasarkan ID provinsi dengan Caching (TTL 6 jam)
 */
function getCities(provinceId) {
  const cache = CacheService.getScriptCache();
  const cacheKey = `cities_${provinceId}`;
  const cachedData = cache.get(cacheKey);
  
  if (cachedData) {
    return createJsonResponse({ status: "success", source: "cache", data: JSON.parse(cachedData) });
  }
  
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty("ONGKIR_API_KEY");
  const provider = props.getProperty("ONGKIR_PROVIDER") || "binderbyte";
  
  let url = "";
  if (provider === "binderbyte") {
    url = `https://api.binderbyte.com/v1/kabupaten?api_key=${apiKey}&id_provinsi=${provinceId}`;
  } else {
    url = `https://api.komerce.id/v1/destination/city?province_id=${provinceId}`;
  }
  
  const response = UrlFetchApp.fetch(url, getFetchOptions(provider, apiKey, "GET"));
  const data = normalizeResponse(provider, "cities", JSON.parse(response.getContentText()));
  
  cache.put(cacheKey, JSON.stringify(data), 21600);
  
  return createJsonResponse({ status: "success", source: "api", data: data });
}

/**
 * Menghitung ongkos kirim (Tidak di-cache karena harga bisa berubah dan weight bervariasi)
 */
function getCost(destination, weight, courier) {
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty("ONGKIR_API_KEY");
  const provider = props.getProperty("ONGKIR_PROVIDER") || "binderbyte";
  const origin = props.getProperty("ORIGIN_CITY"); // Default kota asal
  
  if (!origin) {
    throw new Error("ORIGIN_CITY is not configured in Script Properties");
  }
  
  let url = "";
  let data = null;
  
  if (provider === "binderbyte") {
    url = `https://api.binderbyte.com/v1/cost?api_key=${apiKey}&courier=${courier}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&weight=${weight}`;
    const response = UrlFetchApp.fetch(url, getFetchOptions(provider, apiKey, "GET"));
    data = normalizeResponse(provider, "cost", JSON.parse(response.getContentText()));
  } else {
    url = `https://api.komerce.id/v1/shipping/cost`;
    const payload = {
      origin: origin,
      destination: destination,
      weight: parseInt(weight),
      courier: courier
    };
    
    const options = getFetchOptions(provider, apiKey, "POST");
    options.payload = JSON.stringify(payload);
    
    const response = UrlFetchApp.fetch(url, options);
    data = normalizeResponse(provider, "cost", JSON.parse(response.getContentText()));
  }
  
  return createJsonResponse({ status: "success", source: "api", data: data });
}

/**
 * Membentuk opsi UrlFetchApp berdasarkan provider
 */
function getFetchOptions(provider, apiKey, method) {
  const options = {
    method: method,
    muteHttpExceptions: true
  };
  
  if (provider === "komerce") {
    options.headers = {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    };
  }
  // Binderbyte passes API key via URL params, so headers are empty
  
  return options;
}

/**
 * Normalisasi struktur respons dari berbagai provider agar seragam di frontend.
 * Frontend hanya butuh struktur standar:
 * - Provinces: [{id, name}]
 * - Cities: [{id, name}]
 * - Cost: [{service, description, cost, etd}]
 */
function normalizeResponse(provider, type, rawData) {
  // Error handling dasar
  if (provider === "binderbyte" && rawData.status !== 200) {
    throw new Error(rawData.message || "BinderByte API Error");
  }
  if (provider === "komerce" && rawData.status !== "success") {
    throw new Error(rawData.message || "Komerce API Error");
  }

  let normalized = [];
  
  if (provider === "binderbyte") {
    if (type === "provinces") {
      normalized = rawData.data.map(p => ({ id: p.id, name: p.name }));
    } else if (type === "cities") {
      normalized = rawData.data.map(c => ({ id: c.id, name: c.name }));
    } else if (type === "cost") {
      // Binderbyte cost format: data.costs[i].service, data.costs[i].price, data.costs[i].estimated
      if (rawData.data && rawData.data.costs && rawData.data.costs.length > 0) {
        normalized = rawData.data.costs.map(cost => ({
          service: cost.service,
          description: cost.description || cost.service,
          cost: parseInt(cost.price),
          etd: cost.estimated || ""
        }));
      }
    }
  } 
  else if (provider === "komerce") {
    if (type === "provinces") {
      normalized = rawData.data.map(p => ({ id: p.id, name: p.name }));
    } else if (type === "cities") {
      normalized = rawData.data.map(c => ({ id: c.id, name: c.name }));
    } else if (type === "cost") {
      if (rawData.data && rawData.data.length > 0) {
        normalized = rawData.data.map(cost => ({
          service: cost.service_code,
          description: cost.service_name,
          cost: parseInt(cost.price),
          etd: cost.etd || ""
        }));
      }
    }
  }
  
  return normalized;
}

/**
 * Output JSON tanpa custom CORS headers (Google Web App otomatis mengatasinya jika mode Anyone)
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
