import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const useName = () => {
  const [name, setName] = useState("绩途");
  const [mobile, setMobile] = useState(""); 

  useEffect(() => {
    fetch("/index/getzName")
      .then((res) => res.json())
      .then((data) => {
        setName(data.name || "绩途");
        setMobile(data.mobile);
        document.title = data.name || "绩途";
      });
  }, []);

  return { name, mobile };
};

const NameService = createContainer(useName);

export default NameService;
