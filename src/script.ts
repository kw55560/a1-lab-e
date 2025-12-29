

type StyleMap = {
    [key: string]: string;
  };
  
  const appState = {
    currentStyle: "style1",
    styles: {
      style1: "style-1.css",
      style2: "style-2.css",
      style3: "style-3.css",
    } as StyleMap,
  };
  
  function loadStyle(styleName: string): void {
    const oldLink = document.getElementById("dynamic-style");
    if (oldLink) {
      oldLink.remove();
    }
  
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `/${appState.styles[styleName]}`;
    link.id = "dynamic-style";
  
    document.head.appendChild(link);
    appState.currentStyle = styleName;
  }
  
  function renderStyleLinks(): void {
    const container = document.getElementById("style-links");
    if (!container) return;
  
    container.innerHTML = "";
  
    Object.keys(appState.styles).forEach((styleName) => {
      const a = document.createElement("a");
      a.href = "#";
      a.innerText = styleName;
      a.style.marginRight = "10px";
  
      a.addEventListener("click", (e) => {
        e.preventDefault();
        loadStyle(styleName);
      });
  
      container.appendChild(a);
    });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    renderStyleLinks();
    loadStyle(appState.currentStyle);
  });
  