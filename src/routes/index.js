const express = require('express');
const authRoute = require("../routes/auth");
const accountRoute = require("../routes/account");
const destinationRoute = require("../routes/destination");
const dataHandlerRoute = require("../routes/dataHandler");

const router = express.Router();

const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute
    },
    {
        path: '/account',
        route: accountRoute
    },
    {
        path: '/destination',
        route: destinationRoute
    },
    {
        path: '/server',
        route: dataHandlerRoute
    },
]

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route)
})

module.exports = router;