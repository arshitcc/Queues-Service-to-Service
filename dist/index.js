"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const jobs_1 = require("./jobs");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
const PORT = +((_a = process.env.PORT) !== null && _a !== void 0 ? _a : 8000);
app.get("/", (req, res) => {
    return res.status(200).json({ message: "Server is up and running" });
});
app.post("/notify", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log(req.body);
    const { planID, userID, left } = req.body;
    const job = yield jobs_1.reviewReminderQueue.add(`notify-${userID}`, {
        userID,
        plan: planID,
        message: "Your Plan is about to expire. Please renew your plan.",
        left,
    });
    res.status(200).json({ message: "Notification Enqueued", job });
}));
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
