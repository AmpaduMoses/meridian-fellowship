export interface FaqState {
  openIndex: number | null
}

export type FaqAction = { type: 'toggle'; index: number }

export const initialFaqState: FaqState = { openIndex: null }

/** Single-open accordion: toggling the open item closes it, any other opens it. */
export function faqReducer(state: FaqState, action: FaqAction): FaqState {
  switch (action.type) {
    case 'toggle':
      return { openIndex: state.openIndex === action.index ? null : action.index }
  }
}
