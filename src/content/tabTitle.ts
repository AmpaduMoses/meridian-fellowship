/** Light-side tab titles shown while the tab is hidden (Requirement 3.6). */

export interface TabTitleContent {
  readonly comeBack: string
  readonly stillWaiting: string
  readonly stillWaitingDelayMs: number
}

export const tabTitleContent: TabTitleContent = {
  comeBack: 'Come back…',
  stillWaiting: "We're still waiting.",
  stillWaitingDelayMs: 30000,
}
