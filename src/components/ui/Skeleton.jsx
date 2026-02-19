import React from 'react';

const Skeleton = ({ className = '' }) => (
    <div className={`animate-pulse bg-white/5 rounded-xl ${className}`} />
);

export const ProductCardSkeleton = () => (
    <div className="bg-gaming-card border border-white/5 rounded-2xl overflow-hidden">
        <Skeleton className="aspect-[4/3] rounded-none" />
        <div className="p-5 space-y-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-3/4" />
            <div className="flex justify-between items-center pt-2">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-10 w-10 rounded-xl" />
            </div>
        </div>
    </div>
);

export const DetailSkeleton = () => (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
        <Skeleton className="h-4 w-32 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Skeleton className="aspect-square rounded-3xl" />
            <div className="space-y-6">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-4 w-64" />
                <Skeleton className="h-10 w-40" />
                <Skeleton className="h-14 w-full rounded-2xl" />
            </div>
        </div>
    </div>
);

export default Skeleton;
