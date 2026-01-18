'use server';

import { cookies } from 'next/headers';
import { ThemeName } from '@/themes/types';

export async function setThemeCookie(theme: ThemeName) {
    cookies().set('theme', theme, {
        maxAge: 60 * 60 * 24 * 365, // 1 year
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
      });
}