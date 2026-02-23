'use client';

interface CategoryFilterProps {
    categories: string[];
    selectedCategory: string;
    onSelect: (category: string) => void;
    theme?: 'heritage' | 'chic' | 'bloom' | 'deco';
    primaryColor?: string;
}

export const CategoryFilter = ({
    categories,
    selectedCategory,
    onSelect,
    theme = 'heritage',
    primaryColor
}: CategoryFilterProps) => {
    const isChic = theme === 'chic';
    const isBloom = theme === 'bloom';
    const isDeco = theme === 'deco';

    return (
        <div className="flex overflow-x-auto gap-3 pb-2 w-full custom-scrollbar no-scrollbar snap-x snap-mandatory px-4 sm:px-0 sm:justify-center">
            <button
                onClick={() => onSelect('')}
                className={`flex-shrink-0 snap-center px-8 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${selectedCategory === ''
                    ? isChic ? 'bg-[var(--theme-primary)] text-white' :
                        isBloom ? 'bg-[var(--theme-primary)] text-white rounded-full' :
                            isDeco ? 'bg-[var(--theme-accent)] text-[var(--theme-primary)]' :
                                'bg-[var(--theme-primary)] text-white rounded-md'
                    : isChic ? 'bg-transparent text-neutral-400 hover:text-[var(--theme-primary)]' :
                        isBloom ? 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full hover:bg-[var(--theme-primary)]/20' :
                            isDeco ? 'bg-[var(--theme-primary)] text-[var(--theme-accent)]/50 border border-[var(--theme-accent)]/20 hover:border-[var(--theme-accent)]/40' :
                                'bg-[var(--theme-primary)]/5 text-[var(--theme-primary)]/60 rounded-md hover:bg-[var(--theme-primary)]/10'
                    }`}
            >
                All Collections
            </button>
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`flex-shrink-0 snap-center px-8 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${selectedCategory === category
                        ? isChic ? 'bg-[var(--theme-primary)] text-white' :
                            isBloom ? 'bg-[var(--theme-primary)] text-white rounded-full' :
                                isDeco ? 'bg-[var(--theme-accent)] text-[var(--theme-primary)] border-none' :
                                    'bg-[var(--theme-primary)] text-white rounded-md'
                        : isChic ? 'bg-transparent text-neutral-400 hover:text-[var(--theme-primary)]' :
                            isBloom ? 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full hover:bg-[var(--theme-primary)]/20' :
                                isDeco ? 'bg-[var(--theme-primary)] text-[var(--theme-accent)]/50 border border-[var(--theme-accent)]/20 hover:border-[var(--theme-accent)]/40' :
                                    'bg-[var(--theme-primary)]/5 text-[var(--theme-primary)]/60 rounded-md hover:bg-[var(--theme-primary)]/10'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};
