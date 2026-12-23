const { buscarVideo } = require("../lib/tiktok");

module.exports = async (req, res) => {
  try {
    const data = await buscarVideo(req.query.url);
    res.status(200).json({ title: data.title, cover: data.cover });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};