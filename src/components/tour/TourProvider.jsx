import { createContext, useContext, useEffect, useRef, useState } from "react";
import BellaLogo from "../../assets/logo.png";

const TourContext = createContext({
  steps: [],
  micRef: null,
  textAreaRef: null,
  aboutUsRef: null,
  settingsRef: null,
  voiceRef: null,
  changeThemeRef: null,
  handleTourChange: () => {},
});

const TourProvider = ({ children }) => {
  const textAreaRef = useRef(null);
  // const micRef = useRef(null);
  const aboutUsRef = useRef(null);
  const settingsRef = useRef(null);

  const voiceRef = useRef(null);
  const changeThemeRef = useRef(null);

  const [mic, micRef] = useState(false);
  const allSteps = [
    {
      title: "Welcome to Be-lla!",
      description: "Click on next to get started.",
      cover: <img src={BellaLogo} alt="BellaLogo" className="h-28" />,
      target: null,
    },
    {
      title: "Chat with Be-lla with texts",
      description: "Start typing here to send a message to Be-lla.",
      target: () => textAreaRef.current,
    },
    {
      title: "Chat with Be-lla with voice",
      description:
        'Alternatively, click on the mic icon or speak "Hello, Be-lla" to activate voice mode and start talking with Be-lla.',
      target: () => mic,
    },
    {
      title: "A Note fron our Heart",
      description: "Click on the button to learn more about Be-lla.",
      target: () => aboutUsRef.current,
    },
    {
      title: "Settings",
      description: "You can change the theme, voice of Be-lla from here.",
      target: () => settingsRef.current,
      // placement: "bottomRight",
      ...(window.innerWidth > 600 ? {placement: "bottomLeft"} : {})

    },
    {
      title: "Change Be-lla's voice",
      description: "You can change the voice of Be-lla from here.",
      target: () => voiceRef.current,
      // placement: "bottomLeft"
    },
    {
      title: "Change Be-lla's theme",
      description: "You can change the theme of Be-lla from here.",
      target: () => changeThemeRef.current,
      // placement: "bottomLeft"

    },
  ]
  const [steps, setSteps] = useState(allSteps);

  useEffect(() => {
    if(!mic) {
      setSteps((steps) => steps.filter(step => step.title !== "Chat with Be-lla with voice"));
    } else {
      setSteps(allSteps);
    }
  }, [mic])

  const handleTourChange = (current) => {
    const settingsIdx = steps.findIndex((step) => step.title === "Settings");
    if (current === settingsIdx + 1) {
      console.log({ current, settingsIdx, settingsRef });
      settingsRef.current.click();
    }
  };

  console.log({ steps, mic });

  return (
    <TourContext.Provider
      value={{
        steps,
        textAreaRef,
        micRef,
        aboutUsRef,
        settingsRef,
        voiceRef,
        changeThemeRef,
        handleTourChange,
      }}
    >
      {children}
    </TourContext.Provider>
  );
};

const useTour = () => {
  const context = useContext(TourContext);
  if (!context) {
    throw new Error("useTour must be used within a TourProvider");
  }
  return context;
};

export { TourProvider, useTour };
