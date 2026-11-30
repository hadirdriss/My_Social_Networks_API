const { Op } = require("sequelize");
const { Event, User } = require("../models");
const includes = [
  { model: User, as: "participants", attributes: ["id","nom","prenom","email"], through: { attributes: [] } },
  { model: User, as: "organizers", attributes: ["id","nom","prenom","email"], through: { attributes: [] } }
];
exports.createEvent = async (req, res) => {
  try {
    const { organizerIds, ...data } = req.body;
    if (!Array.isArray(organizerIds) || !organizerIds.length)
      return res.status(400).json({ message: "Un événement doit avoir au moins un organisateur : organizerIds: [id]." });
    const users = await User.findAll({ where: { id: { [Op.in]: [...new Set(organizerIds.map(Number))] } } });
    if (users.length !== new Set(organizerIds.map(Number)).size)
      return res.status(400).json({ message: "Un organisateur indiqué n'existe pas." });
    const event = await Event.sequelize.transaction(async t => {
      const e = await Event.create(data, { transaction: t });
      await e.addOrganizers(users, { transaction: t });
      return e;
    });
    res.status(201).json(await Event.findByPk(event.id, { include: includes }));
  } catch (e) { res.status(400).json({ message: e.message }); }
};
exports.getEvents = async (req, res) => {
  const q = (req.query.q || "").trim();
  const where = q ? { [Op.or]: ["titre","lieu","description"].map(k => ({ [k]: { [Op.like]: `%${q}%` } })) } : {};
  res.json(await Event.findAll({ where, include: includes }));
};
exports.getEventById = async (req, res) => {
  const e = await Event.findByPk(req.params.id, { include: includes });
  if (!e) return res.status(404).json({ message: "Événement introuvable." });
  res.json(e);
};
exports.updateEvent = async (req, res) => {
  const e = await Event.findByPk(req.params.id);
  if (!e) return res.status(404).json({ message: "Événement introuvable." });
  try { await e.update(req.body); res.json(e); } catch (err) { res.status(400).json({ message: err.message }); }
};
exports.deleteEvent = async (req, res) => {
  const e = await Event.findByPk(req.params.id);
  if (!e) return res.status(404).json({ message: "Événement introuvable." });
  await e.destroy(); res.json({ message: "Événement supprimé." });
};
exports.addParticipant = async (req, res) => {
  const e = await Event.findByPk(req.params.id), u = await User.findByPk(req.body.userId);
  if (!e || !u) return res.status(404).json({ message: "Événement ou utilisateur introuvable." });
  if (await e.countParticipants() >= e.capacite) return res.status(409).json({ message: "Capacité maximale atteinte." });
  await e.addParticipant(u); res.json({ message: "Participant ajouté." });
};
exports.getParticipants = async (req, res) => {
  const e = await Event.findByPk(req.params.id);
  if (!e) return res.status(404).json({ message: "Événement introuvable." });
  res.json(await e.getParticipants({ attributes: ["id","nom","prenom","email"], joinTableAttributes: [] }));
};
exports.addOrganizer = async (req, res) => {
  const e = await Event.findByPk(req.params.id), u = await User.findByPk(req.body.userId);
  if (!e || !u) return res.status(404).json({ message: "Événement ou utilisateur introuvable." });
  await e.addOrganizer(u); res.json({ message: "Organisateur ajouté." });
};
exports.getOrganizers = async (req, res) => {
  const e = await Event.findByPk(req.params.id);
  if (!e) return res.status(404).json({ message: "Événement introuvable." });
  res.json(await e.getOrganizers({ attributes: ["id","nom","prenom","email"], joinTableAttributes: [] }));
};
