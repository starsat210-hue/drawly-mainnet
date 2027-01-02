export default async function handler(req, res) {
  const apiKey = process.env.PI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "PI_API_KEY is missing in Vercel" });
  }

  // لاختبار الرابط مباشرة من المتصفح
  if (req.method === "GET") {
    return res.status(200).json({ status: "OK", message: "API is working properly!" });
  }

  // للتعامل مع طلبات الدفع القادمة من تطبيقك
  if (req.method === "POST") {
    const { action, paymentId, txid } = req.body;
    const headers = {
      "Authorization": `Key ${apiKey}`,
      "Content-Type": "application/json"
    };

    try {
      if (action === "approve") {
        const response = await fetch(`https://minepi.com{paymentId}/approve`, {
          method: "POST",
          headers
        });
        const data = await response.json();
        return res.status(response.status).json(data);
      }

      if (action === "complete") {
        const response = await fetch(`https://minepi.com{paymentId}/complete`, {
          method: "POST",
          headers,
          body: JSON.stringify({ txid })
        });
        const data = await response.json();
        return res.status(response.status).json(data);
      }

      return res.status(400).json({ error: "Invalid action" });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}
