'use client';

import { useState } from 'react';
import { Headphones, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Support Card Component
 * Collapsible widget showing support contact information
 */
export function SupportCard() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="rounded-xl overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${isExpanded
                        ? 'bg-white/5 text-white'
                        : 'text-white/50 hover:bg-white/5 hover:text-white'
                    }`}
            >
                <div className="flex items-center gap-3">
                    <Headphones className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide">Support</span>
                </div>
                {isExpanded ? (
                    <ChevronUp className="w-4 h-4 opacity-50" />
                ) : (
                    <ChevronDown className="w-4 h-4 opacity-50" />
                )}
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${isExpanded
                        ? 'max-h-40 opacity-100'
                        : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
            >
                <div className="px-4 py-2 space-y-2 mt-1 ml-3 border-l border-white/10 text-xs text-white/50">
                    <a
                        href="mailto:support@jewelhaat.com"
                        className="flex items-center gap-2 hover:text-white transition-colors pl-4"
                    >
                        <span>support@jewelhaat.com</span>
                    </a>
                    <div className="flex items-center gap-2 pl-4">
                        <span>+91 98765 43210</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
