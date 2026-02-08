import React from 'react';

const DataStream: React.FC = () => {
  const streams = Array.from({ length: 15 }, (_, i) => ({
    delay: i * 0.5,
    duration: 15 + Math.random() * 10,
    left: (i * 7) % 100
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {streams.map((stream, index) => (
        <div
          key={index}
          className="absolute top-0 w-px opacity-30"
          style={{
            left: `${stream.left}%`,
            height: '100%',
            background: 'linear-gradient(to bottom, transparent, rgba(253, 184, 19, 0.5), transparent)',
            animation: `dataFlow ${stream.duration}s linear infinite`,
            animationDelay: `${stream.delay}s`
          }}
        />
      ))}
      <style>{`
        @keyframes dataFlow {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default DataStream;
