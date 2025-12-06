import { useEffect, useRef } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "../../lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.2,
  animated = true,
}) => {
  const [scope, animate] = useAnimate();
  let wordsArray = words?.split(" ");
  useEffect(() => {
    if (!animated) return;
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration ? duration : 1,
        delay: stagger(0.2),
      }
    );
  }, [scope.current]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
            <MotionWord
              key={word + idx}
              className="font-light opacity-0 text-text"
              style={{
                filter: filter ? "blur(10px)" : "none",
              }}
              word={word}
            />
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="md:p-1">
        <div className="font-sans text-sm font-light leading-snug tracking-wide text-text">
          {animated ? renderWords() : words}
        </div>
      </div>
    </div>
  );
};

const MotionWord = ({ word, style, className }) => {
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <motion.span ref={scrollRef} className={className} style={style} onUpdate={(latest) => {
      if(latest.opacity > 0.9){
        scrollRef.current.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      }
    }}>
      {word}{" "}
    </motion.span>
  );
};
