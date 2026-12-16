const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("home", { activePage: "home" });
});

router.get("/about", (req, res) => {
  res.render("about", {
    title: "About",
    activePage: "about",
  });
});

router.get("/menu", (req, res) => {
  res.render("menu", {
    title: "Menu",
    activePage: "menu",
  });
});

router.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contact",
    activePage: "contact",
  });
});

router.get("/chefs", (req, res) => {
  res.render("chefs", {
    title: "Chefs",
    activePage: "chefs",
  });
});

router.get("/reservation", (req, res) => {
  res.render("reservation", {
    title: "Reservation",
    activePage: "reservation",
  });
});

router.get("/reviews", (req, res) => {
  res.render("reviews", {
    title: "Reviews",
    activePage: "reviews",
  });
});

module.exports = router;
