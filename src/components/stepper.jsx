import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import * as Stepperize from '@stepperize/react'
import { cn } from '@/lib/utils'

const StepperContext = createContext(undefined)
const StepItemContext = createContext(undefined)

function useStepper() {
  const ctx = useContext(StepperContext)
  if (!ctx) throw new Error('useStepper must be used within a Stepper')
  return ctx
}

function useStepItem() {
  const ctx = useContext(StepItemContext)
  if (!ctx) throw new Error('useStepItem must be used within a StepperItem')
  return ctx
}

function Stepper({ children, className, defaultValue, indicatorClassName, indicators = {}, indicatorVariant, onValueChange, orientation = 'horizontal', responsive = false, steps, value, ...props }) {
  const stepperDefRef = useRef(null)

  if (stepperDefRef.current === null) {
    stepperDefRef.current = Stepperize.defineStepper(steps)
  }

  const stepper = stepperDefRef.current.useStepper({ initialStep: defaultValue || steps[0]?.id })

  const [triggerNodes, setTriggerNodes] = useState([])
  const [isMdUp, setIsMdUp] = useState(() => typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true)

  useEffect(() => {
    if (!responsive) return
    const mql = window.matchMedia('(min-width: 768px)')
    const handler = (e) => setIsMdUp('matches' in e ? e.matches : mql.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [responsive])

  const registerTrigger = useCallback((node, remove = false) => {
    setTriggerNodes(prev => {
      if (!node) return prev
      if (remove) return prev.filter(n => n !== node)
      return prev.includes(node) ? prev : [...prev, node]
    })
  }, [])

  const focusNext = useCallback((currentIdx) => triggerNodes[(currentIdx + 1) % triggerNodes.length]?.focus(), [triggerNodes])
  const focusPrev = useCallback((currentIdx) => triggerNodes[(currentIdx - 1 + triggerNodes.length) % triggerNodes.length]?.focus(), [triggerNodes])
  const focusFirst = useCallback(() => triggerNodes[0]?.focus(), [triggerNodes])
  const focusLast = useCallback(() => triggerNodes[triggerNodes.length - 1]?.focus(), [triggerNodes])

  const effectiveOrientation = useMemo(() => {
    if (responsive && orientation === 'horizontal') return isMdUp ? 'horizontal' : 'vertical'
    return orientation
  }, [responsive, orientation, isMdUp])

  const contextValue = {
    configOrientation: orientation, focusFirst, focusLast, focusNext, focusPrev,
    indicatorClassName, indicators, indicatorVariant, orientation: effectiveOrientation,
    registerTrigger, responsive, stepper, steps, triggerNodes,
  }

  useEffect(() => {
    if (typeof value === 'string' && value !== stepper.current.id) {
      stepper.goTo(value)
    }
  }, [value])

  const prevIdRef = useRef(stepper.current.id)
  useEffect(() => {
    if (stepper.current.id !== prevIdRef.current) {
      prevIdRef.current = stepper.current.id
      onValueChange?.(stepper.current.id)
    }
  })

  return (
    <StepperContext.Provider value={contextValue}>
      <div role="tablist" aria-orientation={effectiveOrientation} data-slot="stepper" className={cn('w-full', className)} data-orientation={effectiveOrientation} {...props}>
        {children}
      </div>
    </StepperContext.Provider>
  )
}

function StepperItem({ children, className, completed = false, disabled = false, loading = false, stepId, ...props }) {
  const { stepper, steps } = useStepper()
  const stepIndex = steps.findIndex(s => s.id === stepId)
  const currentIndex = stepper.index
  const step = steps.find(s => s.id === stepId)

  const state = completed || stepIndex < currentIndex ? 'completed' : currentIndex === stepIndex ? 'active' : 'inactive'
  const isLoading = loading && currentIndex === stepIndex

  return (
    <StepItemContext.Provider value={{ step, index: stepIndex, state, isDisabled: disabled, isLoading }}>
      <div
        data-slot="stepper-item"
        className={cn(
          'group/step relative flex justify-center',
          'group-data-[orientation=horizontal]/stepper-nav:flex-1 group-data-[orientation=horizontal]/stepper-nav:flex-row group-data-[orientation=horizontal]/stepper-nav:items-start',
          'group-data-[orientation=vertical]/stepper-nav:flex-col group-data-[orientation=vertical]/stepper-nav:items-start',
          className,
        )}
        data-state={state}
        {...(isLoading ? { 'data-loading': true } : {})}
        {...props}
      >
        {children}
      </div>
    </StepItemContext.Provider>
  )
}

function StepperTrigger({ children, className, tabIndex, ...props }) {
  const { state, isLoading } = useStepItem()
  const { stepper, registerTrigger, triggerNodes, focusNext, focusPrev, focusFirst, focusLast } = useStepper()
  const { step, isDisabled } = useStepItem()
  const isSelected = stepper.current.id === step.id
  const id = `stepper-tab-${step.id}`
  const panelId = `stepper-panel-${step.id}`

  const btnRef = useRef(null)

  const triggerRef = useCallback((node) => {
    if (node) { btnRef.current = node; registerTrigger(node) }
    else if (btnRef.current) { registerTrigger(btnRef.current, true); btnRef.current = null }
  }, [registerTrigger])

  const myIdx = useMemo(() => triggerNodes.findIndex(n => n === btnRef.current), [triggerNodes])

  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': e.preventDefault(); if (myIdx !== -1) focusNext(myIdx); break
      case 'ArrowLeft': case 'ArrowUp': e.preventDefault(); if (myIdx !== -1) focusPrev(myIdx); break
      case 'Home': e.preventDefault(); focusFirst(); break
      case 'End': e.preventDefault(); focusLast(); break
      case 'Enter': case ' ': e.preventDefault(); stepper.goTo(step.id); break
    }
  }

  return (
    <button
      ref={triggerRef}
      role="tab"
      id={id}
      aria-selected={isSelected}
      aria-controls={panelId}
      tabIndex={typeof tabIndex === 'number' ? tabIndex : isSelected ? 0 : -1}
      data-slot="stepper-trigger"
      data-state={state}
      data-loading={isLoading}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 rounded-full outline-none disabled:pointer-events-none disabled:opacity-60',
        'group-data-[orientation=horizontal]/stepper-nav:flex group-data-[orientation=horizontal]/stepper-nav:flex-col',
        'group-data-[orientation=vertical]/stepper-nav:items-start group-data-[orientation=vertical]/stepper-nav:not-last:pb-15',
        className,
      )}
      onClick={() => stepper.goTo(step.id)}
      onKeyDown={handleKeyDown}
      disabled={isDisabled}
      {...props}
    >
      {children}
    </button>
  )
}

function StepperIndicator({ children, className, variant }) {
  const { state, isLoading, step } = useStepItem()
  const { indicators, indicatorClassName, indicatorVariant } = useStepper()
  const resolvedVariant = variant ?? indicatorVariant ?? 'default'

  return (
    <div
      data-slot="stepper-indicator"
      data-state={state}
      className={cn(
        'relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md font-semibold transition-all duration-300',
        resolvedVariant === 'outline'
          ? 'border border-primary/20 bg-transparent text-muted-foreground data-[state=active]:border-2 data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=completed]:border-foreground data-[state=completed]:text-foreground'
          : 'border-background bg-muted ring-offset-background group-data-[state=active]/step:ring-2 group-data-[state=active]/step:ring-primary/30 group-data-[state=active]/step:ring-offset-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=completed]:bg-primary data-[state=completed]:text-primary-foreground',
        indicatorClassName,
        className,
      )}
    >
      <div className="absolute">
        {(isLoading ? indicators?.loading : indicators?.[state]) ?? (step?.icon ? <span className="*:[svg]:size-4">{step.icon}</span> : children)}
      </div>
    </div>
  )
}

function StepperSeparator({ className }) {
  const { state } = useStepItem()
  const { orientation } = useStepper()
  return (
    <div
      data-slot="stepper-separator"
      data-state={state}
      className={cn(
        'absolute m-2 rounded-sm bg-muted transition-colors duration-500 group-data-[state=completed]/step:bg-primary',
        orientation === 'vertical'
          ? 'inset-y-0 top-[calc(50%-22px)] left-2 h-12 w-0.5'
          : 'inset-x-0 top-2 right-[calc(-50%+18px)] left-[calc(50%+18px)] h-0.5 flex-1',
        className,
      )}
    />
  )
}

function StepperTitle({ children, className }) {
  const { state } = useStepItem()
  return <h3 data-slot="stepper-title" data-state={state} className={cn('font-semibold', className)}>{children}</h3>
}

function StepperDescription({ children, className }) {
  const { state } = useStepItem()
  return <div data-slot="stepper-description" data-state={state} className={cn('text-muted-foreground', className)}>{children}</div>
}

function StepperNav({ children, className }) {
  const { stepper, steps, orientation, configOrientation, responsive } = useStepper()
  const responsiveNavClasses = responsive && configOrientation === 'horizontal' ? 'flex-col md:flex-row md:w-full' : ''
  return (
    <nav data-slot="stepper-nav" data-state={stepper.current.id} data-orientation={orientation} className={cn('group/stepper-nav inline-flex self-start data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col', responsiveNavClasses, className)}>
      {children ?? steps.map((step, index) => (
        <StepperItem key={step.id} stepId={step.id}>
          <StepperTrigger>
            <StepperIndicator>{index + 1}</StepperIndicator>
            <div className="flex flex-col group-data-[orientation=vertical]/stepper-nav:text-left">
              <StepperTitle>{step.title}</StepperTitle>
              {step.description && <StepperDescription>{step.description}</StepperDescription>}
            </div>
          </StepperTrigger>
          {index < steps.length - 1 && <StepperSeparator />}
        </StepperItem>
      ))}
    </nav>
  )
}

function StepperPanel({ children, className }) {
  const { stepper } = useStepper()
  return <div data-slot="stepper-panel" data-state={stepper.current.id} className={cn('w-full', className)}>{children}</div>
}

function StepperContent({ children, className, forceMount, value }) {
  const { stepper } = useStepper()
  const isActive = value === stepper.current.id
  if (!forceMount && !isActive) return null
  return (
    <div role="tabpanel" id={`stepper-panel-${value}`} aria-labelledby={`stepper-tab-${value}`} data-slot="stepper-content" data-state={stepper.current.id} className={cn('w-full', className, !isActive && forceMount && 'hidden')} hidden={!isActive && forceMount}>
      {children}
    </div>
  )
}

export { Stepper, StepperContent, StepperDescription, StepperIndicator, StepperItem, StepperNav, StepperPanel, StepperSeparator, StepperTitle, StepperTrigger, useStepItem, useStepper }
