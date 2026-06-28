import { type Config } from 'tailwindcss'

export default {
  theme: {
    typography: {
      invert: {
        css: {
          '--tw-prose-body': 'var(--tw-prose-invert-body)',
          '--tw-prose-headings': 'var(--tw-prose-invert-headings)',
          '--tw-prose-links': 'var(--tw-prose-invert-links)',
          '--tw-prose-links-hover': 'var(--tw-prose-invert-links-hover)',
          '--tw-prose-underline': 'var(--tw-prose-invert-underline)',
          '--tw-prose-underline-hover': 'var(--tw-prose-invert-underline-hover)',
          '--tw-prose-bold': 'var(--tw-prose-invert-bold)',
          '--tw-prose-counters': 'var(--tw-prose-invert-counters)',
          '--tw-prose-bullets': 'var(--tw-prose-invert-bullets)',
          '--tw-prose-hr': 'var(--tw-prose-invert-hr)',
          '--tw-prose-quote-borders': 'var(--tw-prose-invert-quote-borders)',
          '--tw-prose-captions': 'var(--tw-prose-invert-captions)',
          '--tw-prose-code': 'var(--tw-prose-invert-code)',
          '--tw-prose-code-bg': 'var(--tw-prose-invert-code-bg)',
          '--tw-prose-pre-code': 'var(--tw-prose-invert-pre-code)',
          '--tw-prose-pre-bg': 'var(--tw-prose-invert-pre-bg)',
          '--tw-prose-pre-border': 'var(--tw-prose-invert-pre-border)',
          '--tw-prose-th-borders': 'var(--tw-prose-invert-th-borders)',
          '--tw-prose-td-borders': 'var(--tw-prose-invert-td-borders)',
        },
      },
      DEFAULT: {
        css: {
          /* Couleurs Mode Clair (Variables natives v4) */
          '--tw-prose-body': 'var(--color-zinc-600)',
          '--tw-prose-headings': 'var(--color-zinc-900)',
          '--tw-prose-links': 'var(--color-teal-500)',
          '--tw-prose-links-hover': 'var(--color-teal-600)',
          '--tw-prose-underline': 'rgba(20, 184, 166, 0.2)', /* Teal 500 alpha */
          '--tw-prose-underline-hover': 'var(--color-teal-500)',
          '--tw-prose-bold': 'var(--color-zinc-900)',
          '--tw-prose-counters': 'var(--color-zinc-900)',
          '--tw-prose-bullets': 'var(--color-zinc-900)',
          '--tw-prose-hr': 'var(--color-zinc-100)',
          '--tw-prose-quote-borders': 'var(--color-zinc-200)',
          '--tw-prose-captions': 'var(--color-zinc-400)',
          '--tw-prose-code': 'var(--color-zinc-700)',
          '--tw-prose-code-bg': 'rgba(161, 161, 170, 0.2)', /* Zinc 300 alpha */
          '--tw-prose-pre-code': 'var(--color-zinc-100)',
          '--tw-prose-pre-bg': 'var(--color-zinc-900)',
          '--tw-prose-pre-border': 'transparent',
          '--tw-prose-th-borders': 'var(--color-zinc-200)',
          '--tw-prose-td-borders': 'var(--color-zinc-100)',

          /* Couleurs Mode Sombre (Variables natives v4) */
          '--tw-prose-invert-body': 'var(--color-zinc-400)',
          '--tw-prose-invert-headings': 'var(--color-zinc-200)',
          '--tw-prose-invert-links': 'var(--color-teal-400)',
          '--tw-prose-invert-links-hover': 'var(--color-teal-400)',
          '--tw-prose-invert-underline': 'rgba(45, 212, 191, 0.3)', /* Teal 400 alpha */
          '--tw-prose-invert-underline-hover': 'var(--color-teal-400)',
          '--tw-prose-invert-bold': 'var(--color-zinc-200)',
          '--tw-prose-invert-counters': 'var(--color-zinc-200)',
          '--tw-prose-invert-bullets': 'var(--color-zinc-200)',
          '--tw-prose-invert-hr': 'rgba(63, 63, 70, 0.4)', /* Zinc 700 alpha */
          '--tw-prose-invert-quote-borders': 'var(--color-zinc-500)',
          '--tw-prose-invert-captions': 'var(--color-zinc-500)',
          '--tw-prose-invert-code': 'var(--color-zinc-300)',
          '--tw-prose-invert-code-bg': 'rgba(228, 228, 231, 0.05)', /* Zinc 200 alpha */
          '--tw-prose-invert-pre-code': 'var(--color-zinc-100)',
          '--tw-prose-invert-pre-bg': 'rgba(0, 0, 0, 0.4)',
          '--tw-prose-invert-pre-border': 'rgba(228, 228, 231, 0.1)',

          // Structure de base
          color: 'var(--tw-prose-body)',
          lineHeight: '1.75rem',
          '> *': {
            marginTop: '2.5rem',
            marginBottom: '2.5rem',
          },
          p: {
            marginTop: '1.75rem',
            marginBottom: '1.75rem',
          },

          // Titres
          'h2, h3': {
            color: 'var(--tw-prose-headings)',
            fontWeight: '600',
          },
          h2: {
            fontSize: '1.25rem',
            lineHeight: '1.75rem',
            marginTop: '5rem',
            marginBottom: '1rem',
          },
          h3: {
            fontSize: '1rem',
            lineHeight: '1.75rem',
            marginTop: '4rem',
            marginBottom: '1rem',
          },
          ':is(h2, h3) + *': {
            marginTop: '0',
          },

          // Images
          img: {
            borderRadius: '1.5rem',
          },

          // Liens et Inline
          a: {
            color: 'var(--tw-prose-links)',
            fontWeight: '600',
            textDecoration: 'underline',
            textDecorationColor: 'var(--tw-prose-underline)',
            transitionProperty: 'color, text-decoration-color',
            transitionDuration: '150ms',
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          },
          'a:hover': {
            color: 'var(--tw-prose-links-hover)',
            textDecorationColor: 'var(--tw-prose-underline-hover)',
          },
          strong: {
            color: 'var(--tw-prose-bold)',
            fontWeight: '600',
          },
          code: {
            display: 'inline-block',
            color: 'var(--tw-prose-code)',
            fontSize: '0.875rem',
            fontWeight: '600',
            backgroundColor: 'var(--tw-prose-code-bg)',
            borderRadius: '0.5rem',
            paddingLeft: '0.25rem',
            paddingRight: '0.25rem',
          },
          'a code': {
            color: 'inherit',
          },
          ':is(h2, h3) code': {
            fontWeight: '700',
          },

          // Blockquotes
          blockquote: {
            paddingLeft: '1.5rem',
            borderLeftWidth: '2px',
            borderLeftColor: 'var(--tw-prose-quote-borders)',
            fontStyle: 'italic',
          },

          // Listes
          ul: { listStyleType: 'disc' },
          ol: { listStyleType: 'decimal' },
          'ul, ol': { paddingLeft: '1.5rem' },
          li: {
            marginTop: '1.5rem',
            marginBottom: '1.5rem',
            paddingLeft: '0.875rem',
          },
          'li::marker': {
            fontSize: '0.875rem',
            fontWeight: '600',
          },
          'ol > li::marker': { color: 'var(--tw-prose-counters)' },
          'ul > li::marker': { color: 'var(--tw-prose-bullets)' },

          // Blocs de Code
          pre: {
            color: 'var(--tw-prose-pre-code)',
            fontSize: '0.875rem',
            fontWeight: '500',
            backgroundColor: 'var(--tw-prose-pre-bg)',
            borderRadius: '1.5rem',
            padding: '2rem',
            overflowX: 'auto',
            border: '1px solid',
            borderColor: 'var(--tw-prose-pre-border)',
          },
          'pre code': {
            display: 'inline',
            color: 'inherit',
            fontSize: 'inherit',
            fontWeight: 'inherit',
            backgroundColor: 'transparent',
            borderRadius: '0',
            padding: '0',
          },

          // Tables
          table: {
            width: '100%',
            tableLayout: 'auto',
            textAlign: 'left',
            fontSize: '0.875rem',
          },
          thead: {
            borderBottomWidth: '1px',
            borderBottomColor: 'var(--tw-prose-th-borders)',
          },
          'thead th': {
            color: 'var(--tw-prose-headings)',
            fontWeight: '600',
            verticalAlign: 'bottom',
            paddingBottom: '0.5rem',
          },
          'tbody tr': {
            borderBottomWidth: '1px',
            borderBottomColor: 'var(--tw-prose-td-borders)',
          },
          'tbody tr:last-child': { borderBottomWidth: '0' },
          'tbody td': { verticalAlign: 'baseline' },
          ':is(tbody, tfoot) td': {
            paddingTop: '0.5rem',
            paddingBottom: '0.5rem',
          },
        },
      },
    },
  },
} satisfies Config