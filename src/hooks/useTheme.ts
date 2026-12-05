import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme,setTheme]=useState<Theme>(() => {
    try {
      const saved=localStorage.getItem("typerekha-theme") ?? localStorage.getItem("typnivo-theme");
      if(saved==="light"||saved==="dark")return saved;
    } catch { /* Use system preference when storage is unavailable. */ }
    return "light";
  });

  useEffect(()=>{
    document.documentElement.classList.toggle("dark",theme==="dark");
    document.documentElement.classList.toggle("light",theme==="light");
    document.documentElement.style.colorScheme=theme;
    const themeMeta=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    themeMeta?.setAttribute("content",theme==="dark"?"#0A0C0E":"#fafafa");
    try { localStorage.setItem("typerekha-theme",theme); } catch { /* Ignore storage restrictions. */ }
  },[theme]);

  const toggleTheme=useCallback(()=>setTheme(current=>current==="dark"?"light":"dark"),[]);
  return {theme,toggleTheme};
}
