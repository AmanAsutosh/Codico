interface InputPanelProps {
  input: string;
  onChange: (value: string) => void;
}

function InputPanel({ input, onChange }: InputPanelProps) {
  return (
    <div className="bg-[#171a23] border border-gray-800 rounded-lg overflow-hidden min-h-[220px]">

      <div className="h-11 px-4 bg-[#202430] border-b border-gray-800 flex items-center">
        <span className="text-sm font-semibold text-gray-300">
          Custom Input
        </span>
      </div>

      <textarea
        className="w-full h-44 p-4 bg-transparent text-gray-300 text-sm font-mono resize-y outline-none placeholder:text-gray-600"
        placeholder="Enter your input here..."
        value={input}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />

    </div>
  );
}

export default InputPanel;