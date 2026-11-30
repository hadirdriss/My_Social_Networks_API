// Factory CRUD générique pour les ressources simples du TP.
module.exports = (Model, options = {}) => ({
  create: async (req, res) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    } catch (e) { res.status(400).json({ message: e.message }); }
  },
  list: async (req, res) => {
    try {
      const where = {};
      if (options.parentField && req.query[options.parentField])
        where[options.parentField] = req.query[options.parentField];
      const items = await Model.findAll({ where, order: [["id", "ASC"]] });
      res.json(items);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  get: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Ressource introuvable." });
      res.json(item);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  update: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Ressource introuvable." });
      await item.update(req.body);
      res.json(item);
    } catch (e) { res.status(400).json({ message: e.message }); }
  },
  remove: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Ressource introuvable." });
      await item.destroy();
      res.json({ message: "Ressource supprimée." });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
});
