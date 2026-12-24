import { LogoMark } from "./Logo";

const Loader = () => {
  return (
    <div
      role="status"
      className="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-white"
    >
      <span className="sr-only">Loading</span>
      <div className="animate-ping">
        <LogoMark />
      </div>
    </div>
  );
};

export default Loader;
