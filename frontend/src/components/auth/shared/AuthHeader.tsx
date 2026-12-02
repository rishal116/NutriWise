import Logo from "@/components/common/Logo";

interface AuthHeaderProps {
  title: string;
  description: string;
}

export default function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center mb-8">
      <Logo size="large" linkable={false} />

      <h1 className="text-2xl sm:text-[28px] font-bold text-gray-900 tracking-tight mt-5">
        {title}
      </h1>

      <p className="text-gray-500 text-sm mt-1.5">{description}</p>
    </div>
  );
}
