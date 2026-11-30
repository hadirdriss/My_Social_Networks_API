require("dotenv").config();
const express=require("express"),cors=require("cors"),sequelize=require("./config/database");
require("./models"); // Modèles + associations chargés avant sequelize.sync()
const app=express();
app.use(cors());app.use(express.json());
app.get("/",(req,res)=>res.json({message:"My Social Networks API is running!"}));
app.use("/api/users",require("./routes/UserRoutes"));
app.use("/api/events",require("./routes/EventRoutes"));
app.use("/api/groups",require("./routes/GroupRoutes"));
app.use("/api/threads",require("./routes/ThreadRoutes"));
app.use("/api/albums",require("./routes/AlbumRoutes"));
app.use("/api/polls",require("./routes/PollRoutes"));
app.use("/api/tickets",require("./routes/TicketRoutes"));
app.use("/api/shopping-list",require("./routes/ShoppingRoutes"));
app.use("/api/carpools",require("./routes/CarpoolRoutes"));
app.use((req,res)=>res.status(404).json({message:`Route introuvable : ${req.method} ${req.originalUrl}`}));
const PORT=Number(process.env.PORT||3000);
async function startServer(){
 try{
  await sequelize.authenticate();console.log("MySQL connected successfully!");
  await sequelize.sync();console.log("Database synchronized successfully!");
  app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));
 }catch(error){console.error("Database connection error:",error.message);process.exit(1);}
}
startServer();
