const genSidebarConfig = require("./getSidebarConfig");
module.exports = [
  {
    text: "Good Will Hunting",
    collapsible: true,
    children: genSidebarConfig("english/GoodWillHunting/clips", false),
  },
  {
    text: "DesperateHousewives1",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season", false),
  },
  {
    text: "DesperateHousewives2",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season2", false),
  },
  {
    text: "DesperateHousewives3",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season3", false),
  },
  {
    text: "DesperateHousewives4",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season4", false),
  },
  {
    text: "DesperateHousewives5",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season5", false),
  },
  {
    text: "DesperateHousewives6",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season6", false),
  },
  {
    text: "DesperateHousewives7",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season7", false),
  },
  {
    text: "DesperateHousewives8",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season8", false),
  },
];
