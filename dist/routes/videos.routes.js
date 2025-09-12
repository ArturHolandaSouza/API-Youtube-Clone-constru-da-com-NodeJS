"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.videosRoutes = void 0;
const express_1 = require("express"); // Necessário para linkar as rotas ao arquivo principal
const Videos_Repository_1 = require("../modules/videos/repositories/Videos.Repository");
const login_1 = require("../middleware/login");
const videosRoutes = (0, express_1.Router)();
exports.videosRoutes = videosRoutes;
const videoRepository = new Videos_Repository_1.VideoRepository;
videosRoutes.post('/create-video', login_1.login, async (request, response) => {
    videoRepository.create(request, response);
});
videosRoutes.get('/get-videos', login_1.login, async (request, response) => {
    videoRepository.getVideos(request, response);
});
videosRoutes.get('/search-videos', async (request, response) => {
    videoRepository.searchVideos(request, response);
});
