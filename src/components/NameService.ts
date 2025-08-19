import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const DEFAULT_NAME = "绩途";

const useName = () => {
  const [name, setName] = useState(DEFAULT_NAME);
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Prefer static config to avoid 404 HTML being parsed as JSON
        const primaryResponse = await fetch("/site.json", { cache: "no-store" });
        const primaryType = primaryResponse.headers.get("content-type") || "";
        if (primaryResponse.ok && primaryType.includes("application/json")) {
          const data = await primaryResponse.json();
          setName(data.name || DEFAULT_NAME);
          setMobile(data.mobile || "");
          document.title = data.name || DEFAULT_NAME;
          return;
        }

        // Fallback to legacy endpoint if present and returns JSON
        const fallbackResponse = await fetch("/index/getzName", { cache: "no-store" });
        const fallbackType = fallbackResponse.headers.get("content-type") || "";
        if (fallbackResponse.ok && fallbackType.includes("application/json")) {
          const data = await fallbackResponse.json();
          setName(data.name || DEFAULT_NAME);
          setMobile(data.mobile || "");
          document.title = data.name || DEFAULT_NAME;
          return;
        }
      } catch (_) {
        // Ignore and use defaults
      }

      // Ensure sensible defaults if no valid JSON received
      setName(DEFAULT_NAME);
      setMobile("");
      document.title = DEFAULT_NAME;
    };

    loadConfig();
  }, []);

  return { name, mobile };
};

const NameService = createContainer(useName);

export default NameService;
