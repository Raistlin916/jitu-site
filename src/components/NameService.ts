import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const useName = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("//zhudai.zhibook.cn/index/getzName")
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        document.title = data.name;
      });
  }, []);

  return { name };
};

const NameService = createContainer(useName);

export default NameService;
