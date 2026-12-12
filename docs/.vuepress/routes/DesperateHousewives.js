const genSidebarConfig = require("./getSidebarConfig");
module.exports = [
  {
    text: "绝望主妇第一季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season", false),
  },
  {
    text: "绝望主妇第二季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season2", false),
  },
  {
    text: "绝望主妇第三季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season3", false),
  },
  {
    text: "绝望主妇第四季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season4", false),
  },
  {
    text: "绝望主妇第五季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season5", false),
  },
  {
    text: "绝望主妇第六季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season6", false),
  },
  {
    text: "绝望主妇第七季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season7", false),
  },
  {
    text: "绝望主妇第八季",
    collapsible: true,
    children: genSidebarConfig("english/DesperateHousewives/season8", false),
  },
];
