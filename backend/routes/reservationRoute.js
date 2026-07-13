import express from "express";
import send_reservation, { getAllReservations, deleteReservation } from "../controller/reservation.js";

const router = express.Router();

router.post("/send", send_reservation);
router.get("/getall", getAllReservations);
router.delete("/delete/:id", deleteReservation);

export default router;
