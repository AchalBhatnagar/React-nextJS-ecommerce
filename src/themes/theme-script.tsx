// Inline script that runs BEFORE page renders
export function ThemeScript() {
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // This runs before React, preventing flash
              const theme = document.documentElement.getAttribute('data-theme');
              if (theme) {
                document.documentElement.className = 'theme-' + theme;
              }
            })();
          `,
        }}
      />
    );
  }