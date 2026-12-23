const API_HOST = "tiktok-video-no-watermark2.p.rapidapi.com";

async function buscarVideo(link) {
  let host = "";
  try {
    host = new URL(link).hostname;
  } catch {}
  if (host !== "tiktok.com" && !host.endsWith(".tiktok.com")) {
    throw new Error("Cole um link válido do TikTok");
  }

  const params = new URLSearchParams({ url: link, hd: "1" });
  const res = await fetch(`https://${API_HOST}/?${params}`, {
    headers: {
      "x-rapidapi-key": process.env.RAPIDAPI_KEY,
      "x-rapidapi-host": API_HOST
    }
  });
  if (!res.ok) throw new Error(`Erro ${res.status} na API`);

  const json = await res.json();
  if (json.code !== 0) throw new Error(json.msg || "Vídeo não encontrado");
  return json.data;
}

module.exports = { buscarVideo };