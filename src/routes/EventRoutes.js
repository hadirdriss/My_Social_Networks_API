const r=require("express").Router(),c=require("../controllers/EventControllers");
r.post("/",c.createEvent); r.get("/",c.getEvents); r.get("/:id",c.getEventById); r.put("/:id",c.updateEvent); r.delete("/:id",c.deleteEvent);
r.post("/:id/participants",c.addParticipant); r.get("/:id/participants",c.getParticipants);
r.post("/:id/organizers",c.addOrganizer); r.get("/:id/organizers",c.getOrganizers);
module.exports=r;
