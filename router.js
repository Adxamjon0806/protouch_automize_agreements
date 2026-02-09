import { Router } from "express";
import cors from "cors";
import legalEntityAgreement from "./legalEntityAgreement.js";

const router = new Router();

router.post("/new_legal_entity", legalEntityAgreement);

export default router;
