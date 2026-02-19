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
        <div className="flex flex-wrap gap-3 justify-center">
            <button
                onClick={() => onSelect('')}
                className={`px-8 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${selectedCategory === ''
                        ? isChic ? 'bg-black text-white' :
                            isBloom ? 'bg-emerald-600 text-white rounded-full' :
                                isDeco ? 'bg-gold-500 text-navy-900' :
                                    'bg-jaipur-burgundy text-white rounded-md'
                        : isChic ? 'bg-transparent text-neutral-400 hover:text-black' :
                            isBloom ? 'bg-emerald-50/50 text-emerald-800 rounded-full hover:bg-emerald-100' :
                                isDeco ? 'bg-navy-800 text-gold-500/50 border border-gold-500/20 hover:border-gold-500/40' :
                                    'bg-neutral-50 text-neutral-500 rounded-md hover:bg-neutral-100'
                    }`}
            >
                All Collections
            </button>
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`px-8 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${selectedCategory === category
                            ? isChic ? 'bg-black text-white' :
                                isBloom ? 'bg-emerald-600 text-white rounded-full' :
                                    isDeco ? 'bg-gold-500 text-navy-900 border-none' :
                                        'bg-jaipur-burgundy text-white rounded-md'
                            : isChic ? 'bg-transparent text-neutral-400 hover:text-black' :
                                isBloom ? 'bg-emerald-50/50 text-emerald-800 rounded-full hover:bg-emerald-100' :
                                    isDeco ? 'bg-navy-800 text-gold-500/50 border border-gold-500/20 hover:border-gold-500/40' :
                                        'bg-neutral-50 text-neutral-500 rounded-md hover:bg-neutral-100'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};
