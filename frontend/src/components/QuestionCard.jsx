import { useState } from "react";

const QuestionCard = ({ question, onAnswer, current, total }) => {
  const [selected, setSelected] = useState(null);

  const allOptions = [
    ...question.incorrect_answers,
    question.correct_answer,
  ].sort(() => Math.random() - 0.5);

  const handleSelect = (option) => {
    setSelected(option);
    setTimeout(() => {
      onAnswer(option === question.correct_answer);
      setSelected(null);
    }, 800);
  };

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl">
      <h2
        className="text-lg font-semibold mb-4"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />
      <div className="grid grid-cols-1 gap-3">
        {allOptions.map((opt, i) => (
          <button
            key={i}
            className={`p-3 border rounded-lg transition ${
              selected === opt
                ? opt === question.correct_answer
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
                : "hover:bg-blue-100"
            }`}
            onClick={() => handleSelect(opt)}
            dangerouslySetInnerHTML={{ __html: opt }}
          />
        ))}
      </div>
      <div className="text-gray-400 text-sm mt-4 text-right">
        Question {current}/{total}
      </div>
    </div>
  );
};

export default QuestionCard;
