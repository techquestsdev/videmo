import React from 'react';
import CustomVideoPlayer from './custom-video-player';

export default function VideoPlayerTest() {
  // Test with a sample video URL - you can replace this with your actual video URL
  const testVideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Video Player Test</h1>
      <div className="max-w-4xl mx-auto">
        <CustomVideoPlayer
          videoSource={testVideoUrl}
          title="Test Video"
        />
      </div>
    </div>
  );
}