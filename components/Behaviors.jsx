"use client";
import { useEffect } from "react";
import { OctadigPage } from "../lib/legacy-behaviors";

// Starts the page's animations and scaling after the markup is on screen.
export default function Behaviors() {
  useEffect(() => {
    const page = new OctadigPage();
    page.componentDidMount();
    return () => page.componentWillUnmount();
  }, []);
  return null;
}
