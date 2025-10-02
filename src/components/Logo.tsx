import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("relative rounded-full overflow-hidden", className)} aria-label="BlueDove Logo">
    <Image 
        src="https://alhassan-lab.github.io/adConnect/images/dove3.jpg" 
        alt="BlueDove Logo"
        fill
        className="object-cover"
        sizes="32px"
    />
  </div>
);

export default Logo;
