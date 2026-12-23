const API_HOST = "tiktok-video-no-watermark2.p.rapidapi.com";

function limparLink(texto) {
  const achado = String(texto || "").match(
    /(?<![\w.-])(?:https?:\/\/)?(?:[\w-]+\.)*tiktok\.com\/[^\s"'<>]+/i
  );
  if (!achado) return null;

  const bruto = achado[0].replace(/[.,;:!?)\]]+$/, "");
  const url = new URL(/^https?:/i.test(bruto) ? bruto : `https://${bruto}`);
  return `https://${url.hostname}${url.pathname}`;
}

async function buscarVideo(texto) {
  const link = limparLink(texto);
  if (!link) throw new Error("Cole um link válido do TikTok");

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
