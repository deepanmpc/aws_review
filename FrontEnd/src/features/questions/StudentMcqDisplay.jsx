import React from 'react';

function StudentMcqDisplay({ mcqs }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="border-2 border-slate-200 bg-white" role="table">
        <header className="grid grid-cols-[1fr_0.5fr_0.5fr] gap-2 bg-slate-200 p-3 uppercase justify-items-center" role="header">
          <div>Question</div>
          <div>Options</div>
          <div>Answer</div>
        </header>
        {
          mcqs?.map((mcq) => (
            <div key={mcq.id} className="grid grid-cols-[1fr_0.5fr_0.5fr] gap-2 p-3 border-b border-slate-200 items-center justify-items-center">
              <div>{mcq.question}</div>
              <div>
                {mcq.options && mcq.options.length > 0 ? (
                  <ul className="list-disc list-inside">
                    {mcq.options.map((option, index) => (
                      <li key={index}>{option}</li>
                    ))}
                  </ul>
                ) : (
                  <span>No options</span>
                )}
              </div>
              <div>{mcq.answer}</div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default StudentMcqDisplay;
