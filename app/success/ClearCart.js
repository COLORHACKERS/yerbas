'use client';
import { useEffect } from 'react';
import { useShop } from '@/components/Providers';
export default function ClearCart() { const { clear } = useShop(); useEffect(() => { clear(); }, []); return null; }
