const { User, Event, Group, PollQuestion, PollOption, PollResponse, TicketType, Ticket, ShoppingItem, Carpool, Album, Photo, PhotoComment } = require("../models");

exports.addGroupMember = async (req,res) => {
  const g=await Group.findByPk(req.params.id), u=await User.findByPk(req.body.userId);
  if(!g||!u) return res.status(404).json({message:"Groupe ou utilisateur introuvable."});
  await g.addMember(u); res.json({message:"Membre ajouté au groupe."});
};
exports.addGroupAdmin = async (req,res) => {
  const g=await Group.findByPk(req.params.id), u=await User.findByPk(req.body.userId);
  if(!g||!u) return res.status(404).json({message:"Groupe ou utilisateur introuvable."});
  await g.addAdministrator(u); await g.addMember(u); res.json({message:"Administrateur ajouté."});
};
exports.groupMembers = async (req,res) => {
  const g=await Group.findByPk(req.params.id); if(!g) return res.status(404).json({message:"Groupe introuvable."});
  res.json(await g.getMembers({attributes:["id","nom","prenom","email"],joinTableAttributes:[]}));
};
exports.groupAdmins = async (req,res) => {
  const g=await Group.findByPk(req.params.id); if(!g) return res.status(404).json({message:"Groupe introuvable."});
  res.json(await g.getAdministrators({attributes:["id","nom","prenom","email"],joinTableAttributes:[]}));
};

exports.createPollQuestion = async (req,res) => {
  try {
    const { PollQuestion: Q, PollOption: O, Poll } = require("../models");
    const poll=await Poll.findByPk(req.params.id);
    if(!poll) return res.status(404).json({message:"Sondage introuvable."});
    if(!req.body.contenu || !Array.isArray(req.body.options) || req.body.options.length < 2)
      return res.status(400).json({message:"Une question doit avoir au moins deux options possibles."});
    const q=await Q.create({contenu:req.body.contenu,pollId:poll.id});
    await O.bulkCreate(req.body.options.map(libelle=>({libelle,questionId:q.id})));
    res.status(201).json(await Q.findByPk(q.id,{include:[{model:O,as:"options"}]}));
  } catch(e) { res.status(400).json({message:e.message}); }
};
exports.answerPoll = async (req,res) => {
  try {
    const { questionId, optionId, userId }=req.body;
    const q=await PollQuestion.findByPk(questionId);
    const option=await PollOption.findByPk(optionId);
    const user=await User.findByPk(userId);
    if(!q||!option||!user||option.questionId!==q.id) return res.status(400).json({message:"Question, option ou utilisateur invalide."});
    const poll=await require("../models").Poll.findByPk(q.pollId);
    const event=await Event.findByPk(poll.eventId);
    if(!(await event.hasParticipant(user))) return res.status(403).json({message:"Seuls les participants de l'événement peuvent répondre."});
    const [response,created]=await PollResponse.findOrCreate({where:{questionId,userId},defaults:{optionId}});
    if(!created) await response.update({optionId});
    res.json({message:"Réponse enregistrée.",response});
  } catch(e) { res.status(400).json({message:e.message}); }
};
exports.buyTicket = async (req,res) => {
  try {
    const type=await TicketType.findByPk(req.params.typeId);
    if(!type) return res.status(404).json({message:"Type de billet introuvable."});
    const count=await Ticket.count({where:{ticketTypeId:type.id}});
    if(count>=type.quantite) return res.status(409).json({message:"Stock de billets épuisé."});
    const {nom,prenom,adresse,email}=req.body;
    if(![nom,prenom,adresse,email].every(v=>typeof v==="string"&&v.trim()))
      return res.status(400).json({message:"nom, prenom, adresse et email obligatoires."});
    const existing=await Ticket.findOne({where:{email:email.trim().toLowerCase(),eventId:type.eventId}});
    if(existing) return res.status(409).json({message:"Cette personne possède déjà un billet pour cet événement."});
    const ticket=await Ticket.create({ticketTypeId:type.id,eventId:type.eventId,nom,prenom,adresse,email:email.trim().toLowerCase()});
    res.status(201).json(ticket);
  } catch(e) { res.status(400).json({message:e.message}); }
};
exports.createShoppingItem = async (req,res) => {
  try {
    const event=await Event.findByPk(req.body.eventId);
    if(!event) return res.status(404).json({message:"Événement introuvable."});
    if(!event.shoppingListActive) return res.status(403).json({message:"La shopping list n'est pas activée pour cet événement."});
    const user=await User.findByPk(req.body.userId);
    if(!user) return res.status(404).json({message:"Utilisateur introuvable."});
    const duplicate=await ShoppingItem.findOne({where:{eventId:event.id,nom:req.body.nom}});
    if(duplicate) return res.status(409).json({message:"Cet élément existe déjà pour cet événement."});
    const item=await ShoppingItem.create(req.body); res.status(201).json(item);
  } catch(e) { res.status(400).json({message:e.message}); }
};
exports.createCarpool = async (req,res) => {
  try {
    const event=await Event.findByPk(req.body.eventId);
    if(!event) return res.status(404).json({message:"Événement introuvable."});
    if(!event.carpoolActive) return res.status(403).json({message:"Le covoiturage n'est pas activé pour cet événement."});
    const user=await User.findByPk(req.body.userId);
    if(!user) return res.status(404).json({message:"Utilisateur introuvable."});
    const ride=await Carpool.create(req.body); res.status(201).json(ride);
  } catch(e) { res.status(400).json({message:e.message}); }
};
exports.addPhoto = async (req,res) => {
  try {
    const album=await Album.findByPk(req.params.albumId);
    const user=await User.findByPk(req.body.userId);
    if(!album||!user) return res.status(404).json({message:"Album ou utilisateur introuvable."});
    const event=await Event.findByPk(album.eventId);
    if(!(await event.hasParticipant(user))) return res.status(403).json({message:"Seul un participant de l'événement peut poster une photo."});
    const photo=await Photo.create({...req.body,albumId:album.id}); res.status(201).json(photo);
  } catch(e) { res.status(400).json({message:e.message}); }
};

exports.addPhotoComment = async (req,res) => {
  try {
    const photo = await Photo.findByPk(req.params.photoId, { include: [{ model: Album, as: "album" }] });
    const user = await User.findByPk(req.body.userId);
    if (!photo || !user) return res.status(404).json({message:"Photo ou utilisateur introuvable."});
    const event = await Event.findByPk(photo.album.eventId);
    if (!(await event.hasParticipant(user))) return res.status(403).json({message:"Seuls les participants de l'événement peuvent commenter une photo."});
    const comment = await PhotoComment.create({contenu:req.body.contenu, photoId:photo.id, userId:user.id});
    res.status(201).json(comment);
  } catch(e) { res.status(400).json({message:e.message}); }
};
