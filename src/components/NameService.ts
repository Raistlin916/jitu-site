import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const useName = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState(""); 

  useEffect(() => {
    fetch("/index/getzName")
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setMobile(data.mobile);
        document.title = data.name;
      });
  }, []);

  return { name, mobile };
};

const NameService = createContainer(useName);

export default NameService;
