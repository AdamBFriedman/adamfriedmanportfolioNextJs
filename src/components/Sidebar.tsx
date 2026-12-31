import React from "react";
import Link from "next/link";
import { useTheme } from "@mui/material/styles";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import { useDispatch, useSelector } from "react-redux";
import { setMobileMenuClose } from "@/store/mobileMenu/mobileMenuSlice";
import { setDarkMode, setLightMode } from "@/store/darkMode/darkModeSlice";
import type { RootState } from "@/store/store";

export const Sidebar = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state: RootState) => state.isDarkMode.isDarkMode);
  const isMobileMenuOpen = useSelector(
    (state: RootState) => state.isMobileMenuOpen.isMobileMenuOpen
  );

  const setMode = () =>
    isDarkMode ? dispatch(setLightMode()) : dispatch(setDarkMode());

  return (
    <Drawer
      variant="temporary"
      anchor={theme.direction === "rtl" ? "right" : "left"}
      open={isMobileMenuOpen}
      onClose={() => dispatch(setMobileMenuClose())}
      classes={{
        paper: isDarkMode ? "drawerPaper drawerPaperDark" : "drawerPaper",
      }}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile.
      }}
    >
      <div className={"menuBar"}>
        <Divider />
        <Link href="/" className={"menuLink"}>
          <List className={isDarkMode ? "menuItem menuItemDark" : "menuItem"}>
            Home
          </List>
        </Link>
        <Divider className={isDarkMode ? "divider dividerDark" : "divider"} />
        <Link href="/about" className={"menuLink"}>
          <List className={isDarkMode ? "menuItem menuItemDark" : "menuItem"}>
            About
          </List>
        </Link>
        <Divider className={isDarkMode ? "divider dividerDark" : "divider"} />
        <Link href="/projects" className={"menuLink"}>
          <List className={isDarkMode ? "menuItem menuItemDark" : "menuItem"}>
            Projects
          </List>
        </Link>
        <Divider className={isDarkMode ? "divider dividerDark" : "divider"} />
        <Link href="/contact" className={"menuLink"}>
          <List className={isDarkMode ? "menuItem menuItemDark" : "menuItem"}>
            Contact
          </List>
        </Link>
        <Divider className={isDarkMode ? "divider dividerDark" : "divider"} />
        <div className={"sideBarLightbulbWrapper"}>
          <button
            type="button"
            onClick={setMode}
            className={["off", "ui-draggable", "sideBarLightbulb"].join(" ")}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <span className={"sideBarLightBulb2"} style={{ opacity: isDarkMode ? 0 : 1 }} />
          </button>
        </div>
      </div>
    </Drawer>
  );
};

export default Sidebar;
