import { Home, Search, Settings, Group, Users, GroupIcon, User } from "lucide-react";

export const links = {
  admin: [
    {
      title: "Home",
      url: "/app/admin",
      icon: Home,
    },
    {
      title: "Teachers",
      url: "/app/admin/teachers",
      icon: Users,
    },
    {
      title: "Groups",
      url: "/app/admin/groups",
      icon: Group,
    },
    {
      title: "Search",
      url: "#",
      icon: Search,
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
    },
  ],
  teacher: [
    {
      title: "Groups",
      url: "/app/teacher/groups",
      icon: GroupIcon,
    },
    {
      title: "Students",
      url: "/app/teacher/students",
      icon: User,
    },
  ],
};
