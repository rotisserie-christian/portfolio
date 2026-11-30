import PropTypes from 'prop-types';
import ShaderControls from '@/components/visuals/ShaderControls';
import ShaderVisual from '@/components/visuals/ShaderVisual';
import { useShaderDemoTrack } from '@/components/visuals/useShaderDemoTrack';

export default function ShaderDemo({ onClose }) {
  const track = useShaderDemoTrack();

  return (
    <div className="mt-4 flex w-full flex-col items-stretch gap-4">
      <div className="relative h-[500px] w-full overflow-hidden rounded-xl bg-black">
        <ShaderVisual
          isPlaying={track.isPlaying}
          shaderAnalyser={track.shaderAnalyser}
          waveAnalyser={track.waveAnalyser}
          logoAnalyser={track.logoAnalyser}
        />
      </div>
      <div className="w-full">
        <ShaderControls
          onClose={onClose}
          isPlaying={track.isPlaying}
          isLooping={track.isLooping}
          isInitializing={track.isInitializing}
          currentTime={track.currentTime}
          duration={track.duration}
          onPlay={track.play}
          onRestart={track.restart}
          onToggleLoop={track.toggleLoop}
          onScrub={track.seek}
          onScrubPreview={track.previewTime}
        />
      </div>
    </div>
  );
}

ShaderDemo.propTypes = {
  onClose: PropTypes.func,
};
