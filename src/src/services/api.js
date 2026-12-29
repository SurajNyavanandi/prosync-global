/**
 * API client placeholder for Prosync Global CMS and Enquiry endpoints
 */
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function submitEnquiry(payload) {
  if (!API_BASE) {
    return { ok: true, simulated: true, data: payload };
  }
  const res = await fetch(`${API_BASE}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Unable to submit enquiry. Please try again.");
  }
  return res.json();
}
