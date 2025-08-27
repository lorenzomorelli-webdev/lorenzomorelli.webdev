'use client';

import { useEffect } from 'react';
import { roundedRectSDF, Shader, smoothStep, texture } from './liquid-glass.js';

interface LiquidGlassEffectProps {
    mode: 'fixed' | 'follow';
}

const LiquidGlassEffect: React.FC<LiquidGlassEffectProps> = ({ mode }) => {
    useEffect(() => {
        let shader: any | null = null;
        let handleMouseMove: ((e: MouseEvent) => void) | null = null;

        if (typeof window !== 'undefined') {
            if ((window as any).liquidGlass) {
                (window as any).liquidGlass.destroy();
            }

            shader = new Shader({
                width: 200,
                height: 80,
                fragment: (uv: { x: number; y: number; }) => {
                    const ix = uv.x - 0.5;
                    const iy = uv.y - 0.5;
                    const distanceToEdge = roundedRectSDF(
                        ix,
                        iy,
                        0.3,
                        0.2,
                        0.6
                    );
                    const displacement = smoothStep(0.8, 0, distanceToEdge - 0.15);
                    const scaled = smoothStep(0, 1, displacement);
                    return texture(ix * scaled + 0.5, iy * scaled + 0.5);
                }
            });

            if (mode === 'follow') {
                if (shader.container) {
                    // Prevent interaction with the element itself to avoid conflicts with dragging
                    shader.container.style.pointerEvents = 'none';
                    // Hide cursor grab style
                    shader.container.style.cursor = 'default';
                }

                handleMouseMove = (e: MouseEvent) => {
                    if (shader && shader.container) {
                        const x = e.clientX - shader.width / 2;
                        const y = e.clientY - shader.height / 2;

                        // The constrainPosition method is on the shader instance
                        const constrained = shader.constrainPosition(x, y);

                        shader.container.style.left = `${constrained.x}px`;
                        shader.container.style.top = `${constrained.y}px`;
                        shader.container.style.transform = 'none';
                    }
                };
                document.addEventListener('mousemove', handleMouseMove);
            }

            shader.appendTo(document.body);
            (window as any).liquidGlass = shader;
        }

        return () => {
            if (handleMouseMove) {
                document.removeEventListener('mousemove', handleMouseMove);
            }
            if (shader) {
                shader.destroy();
                (window as any).liquidGlass = null;
            }
        };
    }, [mode]);

    return null;
};

export default LiquidGlassEffect;
