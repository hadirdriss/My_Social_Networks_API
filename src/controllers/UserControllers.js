const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const { User } = require("../models");
const safe = u => { const x = u.toJSON(); delete x.password; return x; };
exports.createUser = async (req, res) => {
  try {
    const { nom, prenom, email, password } = req.body;
    if (![nom, prenom, email, password].every(v => typeof v === "string" && v.trim()))
      return res.status(400).json({ message: "nom, prenom, email et password sont obligatoires." });
    const normalized = email.trim().toLowerCase();
    if (await User.findOne({ where: { email: normalized } }))
      return res.status(409).json({ message: "Cette adresse email est déjà utilisée." });
    const user = await User.create({ nom: nom.trim(), prenom: prenom.trim(), email: normalized, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ message: "Utilisateur créé.", user: safe(user) });
  } catch (e) { res.status(400).json({ message: e.message }); }
};
exports.getUsers = async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    const where = q ? { [Op.or]: ["nom","prenom","email"].map(k => ({ [k]: { [Op.like]: `%${q}%` } })) } : {};
    const users = await User.findAll({ where, attributes: { exclude: ["password"] } });
    res.json(users);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.getUserById = async (req, res) => {
  const u = await User.findByPk(req.params.id, { attributes: { exclude: ["password"] } });
  if (!u) return res.status(404).json({ message: "Utilisateur introuvable." });
  res.json(u);
};
exports.updateUser = async (req, res) => {
  try {
    const u = await User.findByPk(req.params.id);
    if (!u) return res.status(404).json({ message: "Utilisateur introuvable." });
    const data = { ...req.body };
    if (data.email) data.email = data.email.trim().toLowerCase();
    if (data.password) data.password = await bcrypt.hash(data.password, 12);
    await u.update(data);
    res.json({ message: "Utilisateur modifié.", user: safe(u) });
  } catch (e) { res.status(400).json({ message: e.message }); }
};
exports.deleteUser = async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ message: "Utilisateur introuvable." });
  await u.destroy();
  res.json({ message: "Utilisateur supprimé." });
};
