'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function PageWrapper({ children }: { children: ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="px-4 md:px-8 lg:px-12 py-6"
        >
            {children}
        </motion.div>
    );
}
