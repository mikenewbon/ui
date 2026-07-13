import type { ModuleOptions } from '../module'

// Active-tab highlight shown before reka-ui's `TabsIndicator` mounts (SSR / pre-hydration).
// reka-ui only renders the real indicator on the client (it needs DOM measurements), so we gate
// a CSS-only pseudo-element fallback on the active trigger by the *absence* of the indicator
// element — the instant reka's measured indicator appears, this selector stops matching.
const ssr = (...classes: string[]) => classes.map(c => `in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:${c}`).join(' ')

// Every variant except `link` renders as a pill: the indicator fills the active trigger.
const pillVariants = ['solid', 'soft', 'subtle', 'outline']

export default (options: Required<ModuleOptions>) => ({
  slots: {
    root: 'flex items-center gap-2',
    list: 'relative flex p-1 group',
    indicator: 'absolute transition-[translate,width] duration-200',
    trigger: ['group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75', options.theme.transitions && 'transition-colors'],
    leadingIcon: 'shrink-0',
    leadingAvatar: 'shrink-0',
    leadingAvatarSize: '',
    label: 'truncate',
    trailingBadge: 'shrink-0',
    trailingBadgeSize: 'sm',
    content: 'w-full rounded-md focus-visible:outline-3'
  },
  variants: {
    color: {
      ...Object.fromEntries((options.theme.colors || []).map((color: string) => [color, {
        content: `outline-${color}/25`
      }])),
      neutral: {
        content: 'outline-inverted/25'
      }
    },
    variant: {
      solid: '',
      soft: '',
      subtle: '',
      outline: '',
      link: {
        list: 'border-default',
        // The indicator is a transparent full-height box sliding behind the active trigger: it
        // carries the `listVariant` background while its `after` pseudo-element draws the line,
        // so both move smoothly together.
        indicator: 'rounded-md after:content-[\'\'] after:absolute after:rounded-full',
        trigger: [ssr('after:content-[\'\']', 'after:absolute', 'after:rounded-full'), ssr('before:content-[\'\']', 'before:absolute', 'before:inset-0', 'before:rounded-md', 'before:-z-10', 'isolate')]
      }
    },
    listVariant: {
      solid: '',
      soft: '',
      subtle: '',
      outline: '',
      ghost: ''
    },
    orientation: {
      horizontal: {
        root: 'flex-col',
        list: 'w-full',
        indicator: 'left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)',
        trigger: 'justify-center'
      },
      vertical: {
        list: 'flex-col',
        indicator: 'top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)'
      }
    },
    size: {
      xs: {
        trigger: 'px-2 py-1 text-xs gap-1',
        leadingIcon: 'size-4',
        leadingAvatarSize: '3xs'
      },
      sm: {
        trigger: 'px-2.5 py-1.5 text-xs gap-1.5',
        leadingIcon: 'size-4',
        leadingAvatarSize: '3xs'
      },
      md: {
        trigger: 'px-3 py-1.5 text-sm gap-1.5',
        leadingIcon: 'size-5',
        leadingAvatarSize: '2xs'
      },
      lg: {
        trigger: 'px-3 py-2 text-sm gap-2',
        leadingIcon: 'size-5',
        leadingAvatarSize: '2xs'
      },
      xl: {
        trigger: 'px-3 py-2 text-base gap-2',
        leadingIcon: 'size-6',
        leadingAvatarSize: 'xs'
      }
    }
  },
  compoundVariants: [{
    variant: pillVariants,
    class: {
      trigger: [`grow`, ssr('before:content-[\'\']', 'before:absolute', 'before:inset-0', 'before:rounded-md', 'before:-z-10', 'isolate')],
      indicator: 'rounded-md'
    }
  }, {
    // The list always uses neutral shades, only the indicator follows the `color` prop.
    variant: pillVariants,
    listVariant: 'solid',
    class: {
      list: 'bg-inverted rounded-lg',
      trigger: 'data-[state=inactive]:text-inverted/60 hover:data-[state=inactive]:not-disabled:text-inverted'
    }
  }, {
    variant: pillVariants,
    listVariant: 'soft',
    class: {
      list: 'bg-elevated rounded-lg'
    }
  }, {
    variant: pillVariants,
    listVariant: 'subtle',
    class: {
      list: 'bg-elevated ring ring-inset ring-accented rounded-lg'
    }
  }, {
    variant: pillVariants,
    listVariant: 'outline',
    class: {
      list: 'ring ring-inset ring-accented rounded-lg'
    }
  },
  // With the `link` variant the list keeps its border, the list variant styles the active tab
  // instead, using the same color treatment as the matching pill variant's indicator.
  ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'link',
    listVariant: 'solid',
    class: {
      indicator: `bg-${color}`,
      trigger: ssr(`before:bg-${color}`)
    }
  })), {
    color: 'neutral',
    variant: 'link',
    listVariant: 'solid',
    class: {
      indicator: 'bg-inverted',
      trigger: ssr('before:bg-inverted')
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'link',
    listVariant: 'soft',
    class: {
      indicator: `bg-${color}/10`,
      trigger: ssr(`before:bg-${color}/10`)
    }
  })), {
    color: 'neutral',
    variant: 'link',
    listVariant: 'soft',
    class: {
      indicator: 'bg-accented/75',
      trigger: ssr('before:bg-accented/75')
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'link',
    listVariant: 'subtle',
    class: {
      indicator: `bg-${color}/10 ring ring-inset ring-${color}/25`,
      trigger: ssr(`before:bg-${color}/10`, 'before:ring', 'before:ring-inset', `before:ring-${color}/25`)
    }
  })), {
    color: 'neutral',
    variant: 'link',
    listVariant: 'subtle',
    class: {
      indicator: 'bg-accented/75 ring ring-inset ring-accented',
      trigger: ssr('before:bg-accented/75', 'before:ring', 'before:ring-inset', 'before:ring-accented')
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'link',
    listVariant: 'outline',
    class: {
      indicator: `ring ring-inset ring-${color}/50`,
      trigger: ssr('before:ring', 'before:ring-inset', `before:ring-${color}/50`)
    }
  })), {
    color: 'neutral',
    variant: 'link',
    listVariant: 'outline',
    class: {
      indicator: 'bg-default ring ring-inset ring-accented',
      trigger: ssr('before:bg-default', 'before:ring', 'before:ring-inset', 'before:ring-accented')
    }
  }, {
    orientation: 'horizontal',
    variant: pillVariants,
    class: {
      indicator: 'inset-y-1'
    }
  }, {
    orientation: 'horizontal',
    variant: 'link',
    class: {
      list: 'border-b -mb-px',
      indicator: 'inset-y-1 after:inset-x-0 after:-bottom-[calc(var(--spacing)+1px)] after:h-px',
      trigger: ssr('after:inset-x-0', 'after:-bottom-[calc(var(--spacing)+1px)]', 'after:h-px')
    }
  }, {
    orientation: 'vertical',
    variant: pillVariants,
    class: {
      indicator: 'inset-x-1',
      list: 'items-center',
      trigger: 'w-full justify-center'
    }
  }, {
    orientation: 'vertical',
    variant: 'link',
    class: {
      list: 'border-s -ms-px',
      indicator: 'inset-x-1 after:inset-y-0 after:-start-[calc(var(--spacing)+1px)] after:w-px',
      trigger: ssr('after:inset-y-0', 'after:-start-[calc(var(--spacing)+1px)]', 'after:w-px')
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'solid',
    class: {
      indicator: `bg-${color} shadow-xs`,
      trigger: [`data-[state=active]:text-inverted outline-${color}/25 focus-visible:outline-3`, ssr(`before:bg-${color}`, 'before:shadow-xs')]
    }
  })), {
    color: 'neutral',
    variant: 'solid',
    class: {
      indicator: 'bg-inverted shadow-xs',
      trigger: [`data-[state=active]:text-inverted outline-inverted/25 focus-visible:outline-3`, ssr('before:bg-inverted', 'before:shadow-xs')]
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'soft',
    class: {
      indicator: `bg-${color}/10`,
      trigger: [`data-[state=active]:text-${color} outline-${color}/25 focus-visible:outline-3`, ssr(`before:bg-${color}/10`)]
    }
  })), {
    color: 'neutral',
    variant: 'soft',
    class: {
      indicator: 'bg-accented/75',
      trigger: [`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`, ssr('before:bg-accented/75')]
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'subtle',
    class: {
      indicator: `bg-${color}/10 ring ring-inset ring-${color}/25`,
      trigger: [`data-[state=active]:text-${color} outline-${color}/25 focus-visible:outline-3`, ssr(`before:bg-${color}/10`, 'before:ring', 'before:ring-inset', `before:ring-${color}/25`)]
    }
  })), {
    color: 'neutral',
    variant: 'subtle',
    class: {
      indicator: 'bg-accented/75 ring ring-inset ring-accented',
      trigger: [`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`, ssr('before:bg-accented/75', 'before:ring', 'before:ring-inset', 'before:ring-accented')]
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'outline',
    class: {
      indicator: `ring ring-inset ring-${color}/50`,
      trigger: [`data-[state=active]:text-${color} outline-${color}/25 focus-visible:outline-3`, ssr('before:ring', 'before:ring-inset', `before:ring-${color}/50`)]
    }
  })), {
    color: 'neutral',
    variant: 'outline',
    class: {
      indicator: 'bg-default ring ring-inset ring-accented',
      trigger: [`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`, ssr('before:bg-default', 'before:ring', 'before:ring-inset', 'before:ring-accented')]
    }
  }, ...(options.theme.colors || []).map((color: string) => ({
    color,
    variant: 'link',
    class: {
      indicator: `after:bg-${color}`,
      trigger: [`data-[state=active]:text-${color} outline-${color}/25 focus-visible:outline-3`, ssr(`after:bg-${color}`)]
    }
  })), {
    color: 'neutral',
    variant: 'link',
    class: {
      indicator: 'after:bg-inverted',
      trigger: [`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`, ssr('after:bg-inverted')]
    }
  }, {
    // A neutral solid indicator would be invisible on the inverted list, flip it to the default background.
    color: 'neutral',
    variant: 'solid',
    listVariant: 'solid',
    class: {
      indicator: 'bg-default',
      trigger: ['data-[state=active]:text-default', ssr('before:bg-default')]
    }
  }, {
    // The inverted active tab needs inverted text regardless of `color`, which only tints the line.
    variant: 'link',
    listVariant: 'solid',
    class: {
      trigger: 'data-[state=active]:text-inverted'
    }
  }],
  defaultVariants: {
    color: 'primary',
    variant: 'solid',
    listVariant: 'soft',
    size: 'md'
  }
})
