import { NextRequest, NextResponse } from "next/server";


export function middleware(request: NextRequest) {

    const response = NextResponse.next();

    // Read theme from cookie
    const theme = request.cookies.get('theme')?.value || 'light';

    console.log('selected ssr theme in actions', theme);

    const validThemes = ['light', 'dark', 'ocean'];
    const selectedTheme = validThemes.includes(theme) ? theme : 'light';

    response.headers.set('x-theme', selectedTheme);
    return response;
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ]
};