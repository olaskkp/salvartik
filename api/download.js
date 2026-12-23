const { Readable } = require("stream");
const { pipeline } = require("stream/promises");
const { buscarVideo } = require("../lib/tiktok");

module.exports = async (req, res) => {
  try {
    const data = await buscarVideo(req.query.url);
    const video = await fetch(data.hdplay || data.play);
    if (!video.ok) throw new Error("Não foi possível baixar o vídeo");

    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Content-Disposition", 'attachment; filename="video-tiktok.mp4"');
    await pipeline(Readable.fromWeb(video.body), res);
  } catch (erro) {
    if (res.headersSent) return res.destroy();
    res.status(400).json({ erro: erro.message });
  }
};