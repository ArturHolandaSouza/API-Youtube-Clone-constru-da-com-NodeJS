"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = require("express"); // Necessário para linkar as rotas ao arquivo principal
const UserRepository_1 = require("../modules/user/repositories/UserRepository");
const userRoutes = (0, express_1.Router)();
exports.userRoutes = userRoutes;
const userRepository = new UserRepository_1.UserRepository();
userRoutes.post('/sign-up', async (request, response) => {
    userRepository.create(request, response);
});
userRoutes.post('/sign-in', async (request, response) => {
    userRepository.login(request, response);
});
