import React from "react";
import { useQuery } from "react-query";
import axios from "axios";

const userGetSessionChats = () => {
  const sessionId = localStorage.getItem("sessionid-bella");
  console.log({ sessionId });
  return useQuery({
    queryFn: () =>
      axios.get(
        `https://agent.pharynxai.in/api/embed/7620f55e-fecf-4749-bba5-bced7daebc78/${sessionId}`,
        {
          transformResponse: (res) => {
            const parsedRes = JSON.parse(res);
            const modifiedData = parsedRes?.history?.map((item) => {
              if (item.role === "user") {
                return {
                  prompt: item.content,
                  response: "",
                  role: "user",
                  audio: "",
                };
              } else if (item.role === "assistant") {
                return {
                  prompt: "",
                  response: item.content,
                  role: "assistant",
                  isFetching: false,
                  audio: "",
                };
              }
            });
            if(modifiedData.length > 0){
              modifiedData.splice(0, 2)
            }
            console.log({modifiedData})
            return modifiedData;
          },
        }
      ),
    queryKey: ["session-chats", sessionId],
    enabled: !!sessionId,
  });
};

export default userGetSessionChats;
