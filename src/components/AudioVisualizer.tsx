// ============================================================
// Audio Visualizer — Animated simulated visualizer
// Procedural animation synced to playback state
// Supports toggleable fullscreen mode
// ============================================================

import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes } from 'react-icons/fa';
import { usePlayer } from '../context/PlayerContext';
import './AudioVisualizer.css';

const BAR_COUNT = 48;
const FULLSCREEN_BAR_COUNT = 96;

export default function AudioVisualizer() {
    const { isPlaying, currentTrack, isVisualizerOpen, toggleVisualizer } = usePlayer();

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fullscreenCanvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        if (!isPlaying || !currentTrack) {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            return;
        }

        const drawLoop = () => {
            const time = performance.now() / 1000;

            // Draw main canvas (player bar)
            if (canvasRef.current) {
                renderBars(canvasRef.current, time, BAR_COUNT);
            }

            // Draw fullscreen canvas if open
            if (fullscreenCanvasRef.current && isVisualizerOpen) {
                renderBars(fullscreenCanvasRef.current, time, FULLSCREEN_BAR_COUNT, true);
            }

            rafRef.current = requestAnimationFrame(drawLoop);
        };

        const renderBars = (canvas: HTMLCanvasElement, time: number, barCount: number, isLarge = false) => {
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const dpr = window.devicePixelRatio || 1;
            const width = canvas.clientWidth * dpr;
            const height = canvas.clientHeight * dpr;

            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }

            ctx.clearRect(0, 0, width, height);

            const totalBarSpace = width / barCount;
            const barWidth = totalBarSpace * (isLarge ? 0.8 : 0.7);
            const gap = totalBarSpace - barWidth;
            const maxBarHeight = height * (isLarge ? 0.9 : 0.85);

            for (let i = 0; i < barCount; i++) {
                // Organic movement using multi-layered sines
                const movement = Math.sin(time * 2.5 + i * 0.3) * 0.3 +
                    Math.sin(time * 1.5 + i * 0.7) * 0.2 +
                    Math.sin(time * 4.0 + i * 0.2) * 0.15;

                // Center bias
                const centerDist = Math.abs(i - barCount / 2) / (barCount / 2);
                const bias = 1.0 - centerDist * 0.4;

                const value = Math.max(0.1, (0.5 + movement) * bias);
                const barHeight = value * maxBarHeight;

                const x = i * (barWidth + gap) + gap / 2;
                const y = height - barHeight;

                const hue = 260 + (i / barCount) * 85;
                const brightness = isLarge ? (50 + value * 20) : (40 + value * 20);

                ctx.fillStyle = `hsla(${hue}, 80%, ${brightness}%, ${0.4 + value * 0.6})`;

                const radius = Math.min(barWidth / 2, isLarge ? 8 : 4);
                ctx.beginPath();
                ctx.roundRect(x, y, barWidth, barHeight, [radius, radius, 0, 0]);
                ctx.fill();

                if (isLarge && value > 0.7) {
                    ctx.shadowColor = `hsla(${hue}, 80%, 70%, 0.4)`;
                    ctx.shadowBlur = 15;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }
        };

        rafRef.current = requestAnimationFrame(drawLoop);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isPlaying, currentTrack, isVisualizerOpen]);

    if (!currentTrack) return null;

    return (
        <>
            <canvas
                ref={canvasRef}
                className={`audio-visualizer ${isPlaying ? 'audio-visualizer--active' : ''}`}
                onClick={toggleVisualizer}
                title="View Fullscreen"
            />

            {isVisualizerOpen && createPortal(
                <div className="visualizer-overlay" onClick={toggleVisualizer}>
                    <button
                        className="visualizer-overlay__close"
                        onClick={(e) => { e.stopPropagation(); toggleVisualizer(); }}
                        aria-label="Close fullscreen"
                    >
                        <FaTimes />
                    </button>

                    <canvas
                        ref={fullscreenCanvasRef}
                        className="visualizer-overlay__canvas"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <div className="visualizer-overlay__info" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={currentTrack.artworkUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentTrack.title)}&background=7c3aed&color=fff&size=512`}
                            className="visualizer-overlay__art"
                            alt=""
                        />
                        <h2 className="visualizer-overlay__title">{currentTrack.title}</h2>
                        <p className="visualizer-overlay__artist">{currentTrack.artist}</p>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
