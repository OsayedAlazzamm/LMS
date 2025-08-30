import { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import "./FAQAccordion.css"

function FAQAccordion() {
    
  const faqData = [
    {
      question: "What does it take to be an excellent author?",
      answer:"Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
    },
    {
      question: "Who will view my content?",
      answer: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
    },
    {
      question: "What does it take to become an author?",
      answer: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
    },
    {
      question: "How to change my password easily?",
      answer: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
    },
    {
      question: "How does it create content?",
      answer: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
    }
  ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
      setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {faqData.map((item, index) => (
        <AccordionItem
          key={index}
          item={item}
          isOpen={openIndex === index}
          onClick={() => toggle(index)}
        />
      ))}
    </div>
  );
}

function AccordionItem({ item, isOpen, onClick }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
  }, [isOpen]);

  return (
    <div className={`accordion-item ${isOpen ? "open" : ""}`}>
      <button className="accordion-header" onClick={onClick}>
        {item.question}
        <FiChevronDown className={`chevron ${isOpen ? "rotate" : ""}`} />
      </button>
      <div
        ref={contentRef}
        className="accordion-body"
        style={{ maxHeight: height }}
      >
        <p>{item.answer}</p>
      </div>
    </div>
  );
}


export default FAQAccordion;