interface AuthDividerProps {
  text?: string;
}

export default function AuthDivider({
  text = "Or continue with",
}: AuthDividerProps) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200" />
      </div>

      <div className="relative flex justify-center text-xs">
        <span className="px-3 bg-white text-gray-400">{text}</span>
      </div>
    </div>
  );
}
