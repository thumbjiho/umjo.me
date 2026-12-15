import { createContext, useContext, useEffect, useState } from "react";

// 디더 효과를 끄고 켠다(끄면 썸네일·사진이 원본으로 보인다). 고른 값은 브라우저에 남는다.
// 끄면 <html data-effects="off"> 가 붙는다
const EffectsContext = createContext({ effects: true, toggleEffects: () => {} });

function initial() {
  try {
    return localStorage.getItem("effects") !== "off";
  } catch {
    return true;
  }
}

export function EffectsProvider({ children }) {
  const [effects, setEffects] = useState(initial);

  useEffect(() => {
    const root = document.documentElement;
    if (effects) delete root.dataset.effects;
    else root.dataset.effects = "off";
    try {
      localStorage.setItem("effects", effects ? "on" : "off");
    } catch {}
  }, [effects]);

  return (
    <EffectsContext.Provider value={{ effects, toggleEffects: () => setEffects((v) => !v) }}>
      {children}
    </EffectsContext.Provider>
  );
}

export const useEffects = () => useContext(EffectsContext);

