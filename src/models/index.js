const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");
const Event = require("./Event");

const model = (name, tableName, fields) => sequelize.define(name, {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ...fields
}, { tableName, timestamps: true });

const Group = model("Group", "groups", {
  nom: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.TEXT },
  icone: { type: DataTypes.STRING(500) },
  photoCouverture: { type: DataTypes.STRING(500) },
  type: { type: DataTypes.ENUM("public", "prive", "secret"), allowNull: false, defaultValue: "public" },
  membresPeuventPublier: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  membresPeuventCreerEvenements: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
});
const Thread = model("Thread", "threads", {
  titre: { type: DataTypes.STRING(180), allowNull: false },
  groupId: { type: DataTypes.INTEGER, allowNull: true },
  eventId: { type: DataTypes.INTEGER, allowNull: true }
});
Thread.addHook("beforeValidate", thread => {
  const hasGroup = thread.groupId !== null && thread.groupId !== undefined;
  const hasEvent = thread.eventId !== null && thread.eventId !== undefined;
  if (hasGroup === hasEvent) throw new Error("Un fil doit être lié à un groupe OU à un événement, jamais aux deux.");
});

const Message = model("Message", "messages", {
  contenu: { type: DataTypes.TEXT, allowNull: false },
  threadId: { type: DataTypes.INTEGER, allowNull: false },
  authorId: { type: DataTypes.INTEGER, allowNull: false }
});
const MessageComment = model("MessageComment", "messagecomments", {
  contenu: { type: DataTypes.TEXT, allowNull: false },
  messageId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
});
const Album = model("Album", "albums", {
  nom: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.TEXT },
  eventId: { type: DataTypes.INTEGER, allowNull: false }
});
const Photo = model("Photo", "photos", {
  url: { type: DataTypes.STRING(500), allowNull: false },
  legende: { type: DataTypes.STRING(255) },
  albumId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
});
const PhotoComment = model("PhotoComment", "photocomments", {
  contenu: { type: DataTypes.TEXT, allowNull: false },
  photoId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
});
const Poll = model("Poll", "polls", {
  titre: { type: DataTypes.STRING(180), allowNull: false },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  creatorId: { type: DataTypes.INTEGER, allowNull: false },
  dateFin: { type: DataTypes.DATE }
});
const PollQuestion = model("PollQuestion", "pollquestions", {
  contenu: { type: DataTypes.STRING(500), allowNull: false },
  pollId: { type: DataTypes.INTEGER, allowNull: false }
});
const PollOption = model("PollOption", "polloptions", {
  libelle: { type: DataTypes.STRING(255), allowNull: false },
  questionId: { type: DataTypes.INTEGER, allowNull: false }
});
const PollResponse = sequelize.define("PollResponse", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  questionId: { type: DataTypes.INTEGER, allowNull: false },
  optionId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: "pollresponses", timestamps: true, indexes: [{ unique: true, fields: ["questionId", "userId"] }] });
const TicketType = model("TicketType", "tickettypes", {
  nom: { type: DataTypes.STRING(120), allowNull: false },
  montant: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
  quantite: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  organizerId: { type: DataTypes.INTEGER, allowNull: false }
});
const Ticket = sequelize.define("Ticket", { id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ticketTypeId: { type: DataTypes.INTEGER, allowNull: false },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  prenom: { type: DataTypes.STRING(100), allowNull: false },
  adresse: { type: DataTypes.STRING(500), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  dateAchat: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, { tableName: "tickets", timestamps: true, indexes: [{ unique: true, fields: ["eventId", "email"] }] });
const ShoppingItem = sequelize.define("ShoppingItem", { id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(150), allowNull: false },
  quantite: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1, validate: { min: 1 } },
  heureArrivee: { type: DataTypes.DATE, allowNull: false },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: "shoppingitems", timestamps: true, indexes: [{ unique: true, fields: ["eventId", "nom"] }] });
const Carpool = model("Carpool", "carpools", {
  lieuDepart: { type: DataTypes.STRING(255), allowNull: false },
  heureDepart: { type: DataTypes.DATE, allowNull: false },
  prix: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0, validate: { min: 0 } },
  placesDisponibles: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  ecartMaxMinutes: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false }
});

const GroupMember = sequelize.define("GroupMember", {}, { tableName: "groupmembers", timestamps: false });
const GroupAdmin = sequelize.define("GroupAdmin", {}, { tableName: "groupadmins", timestamps: false });
const EventParticipant = sequelize.define("EventParticipant", {}, { tableName: "eventparticipants", timestamps: false });
const EventOrganizer = sequelize.define("EventOrganizer", {}, { tableName: "eventorganizers", timestamps: false });

User.belongsToMany(Event, { through: EventParticipant, as: "participatedEvents", foreignKey: "userId", otherKey: "eventId" });
Event.belongsToMany(User, { through: EventParticipant, as: "participants", foreignKey: "eventId", otherKey: "userId" });
User.belongsToMany(Event, { through: EventOrganizer, as: "organizedEvents", foreignKey: "userId", otherKey: "eventId" });
Event.belongsToMany(User, { through: EventOrganizer, as: "organizers", foreignKey: "eventId", otherKey: "userId" });

User.belongsToMany(Group, { through: GroupMember, as: "groups", foreignKey: "userId", otherKey: "groupId" });
Group.belongsToMany(User, { through: GroupMember, as: "members", foreignKey: "groupId", otherKey: "userId" });
User.belongsToMany(Group, { through: GroupAdmin, as: "adminGroups", foreignKey: "userId", otherKey: "groupId" });
Group.belongsToMany(User, { through: GroupAdmin, as: "administrators", foreignKey: "groupId", otherKey: "userId" });

Group.hasMany(Thread, { foreignKey: "groupId", as: "threads" });
Thread.belongsTo(Group, { foreignKey: "groupId", as: "group" });
Event.hasMany(Thread, { foreignKey: "eventId", as: "threads" });
Thread.belongsTo(Event, { foreignKey: "eventId", as: "event" });
Thread.hasMany(Message, { foreignKey: "threadId", as: "messages" });
Message.belongsTo(Thread, { foreignKey: "threadId", as: "thread" });
User.hasMany(Message, { foreignKey: "authorId", as: "authoredMessages" });
Message.belongsTo(User, { foreignKey: "authorId", as: "author" });
Message.hasMany(MessageComment, { foreignKey: "messageId", as: "comments" });
MessageComment.belongsTo(Message, { foreignKey: "messageId", as: "message" });
User.hasMany(MessageComment, { foreignKey: "userId", as: "messageComments" });
MessageComment.belongsTo(User, { foreignKey: "userId", as: "author" });

Event.hasMany(Album, { foreignKey: "eventId", as: "albums" });
Album.belongsTo(Event, { foreignKey: "eventId", as: "event" });
Album.hasMany(Photo, { foreignKey: "albumId", as: "photos" });
Photo.belongsTo(Album, { foreignKey: "albumId", as: "album" });
User.hasMany(Photo, { foreignKey: "userId", as: "photos" });
Photo.belongsTo(User, { foreignKey: "userId", as: "author" });
Photo.hasMany(PhotoComment, { foreignKey: "photoId", as: "comments" });
PhotoComment.belongsTo(Photo, { foreignKey: "photoId", as: "photo" });
User.hasMany(PhotoComment, { foreignKey: "userId", as: "photoComments" });
PhotoComment.belongsTo(User, { foreignKey: "userId", as: "author" });

Event.hasMany(Poll, { foreignKey: "eventId", as: "polls" });
Poll.belongsTo(Event, { foreignKey: "eventId", as: "event" });
User.hasMany(Poll, { foreignKey: "creatorId", as: "createdPolls" });
Poll.belongsTo(User, { foreignKey: "creatorId", as: "creator" });
Poll.hasMany(PollQuestion, { foreignKey: "pollId", as: "questions" });
PollQuestion.belongsTo(Poll, { foreignKey: "pollId", as: "poll" });
PollQuestion.hasMany(PollOption, { foreignKey: "questionId", as: "options" });
PollOption.belongsTo(PollQuestion, { foreignKey: "questionId", as: "question" });
PollQuestion.hasMany(PollResponse, { foreignKey: "questionId", as: "responses" });
PollResponse.belongsTo(PollQuestion, { foreignKey: "questionId", as: "question" });
PollOption.hasMany(PollResponse, { foreignKey: "optionId", as: "responses" });
PollResponse.belongsTo(PollOption, { foreignKey: "optionId", as: "option" });
User.hasMany(PollResponse, { foreignKey: "userId", as: "pollResponses" });
PollResponse.belongsTo(User, { foreignKey: "userId", as: "user" });

Event.hasMany(Ticket, { foreignKey: "eventId", as: "tickets" });
Ticket.belongsTo(Event, { foreignKey: "eventId", as: "event" });
Event.hasMany(TicketType, { foreignKey: "eventId", as: "ticketTypes" });
TicketType.belongsTo(Event, { foreignKey: "eventId", as: "event" });
TicketType.hasMany(Ticket, { foreignKey: "ticketTypeId", as: "tickets" });
Ticket.belongsTo(TicketType, { foreignKey: "ticketTypeId", as: "ticketType" });

Event.hasMany(ShoppingItem, { foreignKey: "eventId", as: "shoppingItems" });
ShoppingItem.belongsTo(Event, { foreignKey: "eventId", as: "event" });
User.hasMany(ShoppingItem, { foreignKey: "userId", as: "shoppingItems" });
ShoppingItem.belongsTo(User, { foreignKey: "userId", as: "user" });
Event.hasMany(Carpool, { foreignKey: "eventId", as: "carpools" });
Carpool.belongsTo(Event, { foreignKey: "eventId", as: "event" });
User.hasMany(Carpool, { foreignKey: "userId", as: "carpools" });
Carpool.belongsTo(User, { foreignKey: "userId", as: "driver" });

module.exports = {
  User, Event, Group, Thread, Message, MessageComment, Album, Photo, PhotoComment,
  Poll, PollQuestion, PollOption, PollResponse, TicketType, Ticket, ShoppingItem, Carpool,
  GroupMember, GroupAdmin, EventParticipant, EventOrganizer
};
