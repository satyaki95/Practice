const express = require("express");
const router = express.Router();

const pages = [
  {
    path: "/",
    view: "index",
    title: "Dashboard",
    activePage: "dashboard",
  },
  {
    path: "/buttons",
    view: "buttons",
    title: "Buttons",
    activePage: "buttons",
  },
  {
    path: "/cards",
    view: "cards",
    title: "Cards",
    activePage: "cards",
  },
  {
    path: "/charts",
    view: "charts",
    title: "Charts",
    activePage: "charts",
  },
  {
    path: "/tables",
    view: "tables",
    title: "Tables",
    activePage: "tables",
  },
  {
    path: "/login",
    view: "login",
    title: "Login",
    activePage: "login",
  },
  {
    path: "/register",
    view: "register",
    title: "Register",
    activePage: "register",
  },
  {
    path: "/forgot-password",
    view: "forgot-password",
    title: "Forgot Password",
    activePage: "forgot-password",
  },
  { path: "/404", view: "404", title: "404", activePage: "404" },
  {
    path: "/blank",
    view: "blank",
    title: "Blank",
    activePage: "blank",
  },
  {
    path: "/utilities-animation",
    view: "utilities-animation",
    title: "Animations",
    activePage: "utilities-animation",
  },
  {
    path: "/utilities-border",
    view: "utilities-border",
    title: "Borders",
    activePage: "utilities-border",
  },
  {
    path: "/utilities-color",
    view: "utilities-color",
    title: "Colors",
    activePage: "utilities-color",
  },
  {
    path: "/utilities-other",
    view: "utilities-other",
    title: "Other Utilities",
    activePage: "utilities-other",
  },
];

pages.forEach(({ path, view, title, activePage }) => {
  const paths = path === "/" ? ["/", "/index"] : path;

  router.get(paths, (req, res) => {
    res.render(view, { title, activePage });
  });
});

module.exports = router;
