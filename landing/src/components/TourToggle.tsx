import type { TourToggleContent } from "../content/landingContent";

type TourToggleProps = {
  content: TourToggleContent;
  isPlaying: boolean;
  onToggle: () => void;
};

function TourToggle({ content, isPlaying, onToggle }: TourToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="mt-8 cursor-pointer rounded-full border border-current/40 px-5 py-2.5 font-medium"
    >
      {isPlaying ? content.pauseText : content.playText}
    </button>
  );
}

export default TourToggle;
