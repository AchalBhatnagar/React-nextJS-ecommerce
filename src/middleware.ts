import { NextRequest, NextResponse } from "next/server";


export function middleware(request: NextRequest) {

    const response = NextResponse.next();

    // Read theme from cookie
    const theme = request.cookies.get('theme')?.value || 'light';

    const validThemes = ['light', 'dark', 'luxury'];
    const selectedTheme = validThemes.includes(theme) ? theme : 'light';

    response.headers.set('x-theme', selectedTheme);
    console.log('theme', selectedTheme);
    return response;
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ]
};