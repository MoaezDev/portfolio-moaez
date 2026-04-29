/**
 * Lightweight carousel matching the shadcn/ui API surface, built on embla-carousel.
 * Exposes <Carousel>, <CarouselContent>, <CarouselItem>, <CarouselPrevious>, <CarouselNext>.
 * Also exposes useCarousel() for custom controls (e.g. dot indicators).
 */
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaOptionsType, EmblaPluginType, EmblaCarouselType } from 'embla-carousel';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { cn } from '@utils/cn';

type Orientation = 'horizontal' | 'vertical';

interface CarouselContextValue {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: EmblaCarouselType | undefined;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
  orientation: Orientation;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

export const useCarousel = () => {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error('useCarousel must be used within <Carousel>');
  return ctx;
};

interface CarouselProps extends HTMLAttributes<HTMLDivElement> {
  opts?: EmblaOptionsType;
  plugins?: EmblaPluginType[];
  orientation?: Orientation;
  setApi?: (api: EmblaCarouselType) => void;
  children: ReactNode;
}

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  ({ opts, plugins, orientation = 'horizontal', setApi, className, children, ...rest }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(
      { ...opts, axis: orientation === 'horizontal' ? 'x' : 'y' },
      plugins,
    );

    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const onSelect = useCallback((embla: EmblaCarouselType) => {
      setCanScrollPrev(embla.canScrollPrev());
      setCanScrollNext(embla.canScrollNext());
      setSelectedIndex(embla.selectedScrollSnap());
    }, []);

    const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
    const scrollNext = useCallback(() => api?.scrollNext(), [api]);
    const scrollTo = useCallback((idx: number) => api?.scrollTo(idx), [api]);

    useEffect(() => {
      if (!api) return undefined;
      setScrollSnaps(api.scrollSnapList());
      onSelect(api);
      api.on('select', onSelect);
      api.on('reInit', onSelect);
      if (setApi) setApi(api);
      return () => {
        api.off('select', onSelect);
        api.off('reInit', onSelect);
      };
    }, [api, onSelect, setApi]);

    const value = useMemo<CarouselContextValue>(
      () => ({
        carouselRef,
        api,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        orientation,
      }),
      [
        carouselRef,
        api,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        orientation,
      ],
    );

    return (
      <CarouselContext.Provider value={value}>
        <div
          ref={ref}
          className={cn('relative', className)}
          role="region"
          aria-roledescription="carousel"
          {...rest}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = 'Carousel';

export const CarouselContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    const { carouselRef, orientation } = useCarousel();
    return (
      <div ref={carouselRef} className="overflow-hidden">
        <div
          ref={ref}
          className={cn(
            'flex',
            orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col',
            className,
          )}
          {...rest}
        />
      </div>
    );
  },
);
CarouselContent.displayName = 'CarouselContent';

export const CarouselItem = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    const { orientation } = useCarousel();
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn(
          'min-w-0 shrink-0 grow-0 basis-full',
          orientation === 'horizontal' ? 'pl-4' : 'pt-4',
          className,
        )}
        {...rest}
      />
    );
  },
);
CarouselItem.displayName = 'CarouselItem';

interface ControlProps extends ComponentPropsWithoutRef<'button'> {}

const ControlButton = forwardRef<HTMLButtonElement, ControlProps & { direction: 'prev' | 'next' }>(
  ({ direction, className, ...rest }, ref) => {
    const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();
    const isPrev = direction === 'prev';
    const Icon = isPrev ? FiChevronLeft : FiChevronRight;

    return (
      <button
        ref={ref}
        type="button"
        aria-label={isPrev ? 'Previous slide' : 'Next slide'}
        disabled={isPrev ? !canScrollPrev : !canScrollNext}
        onClick={isPrev ? scrollPrev : scrollNext}
        className={cn(
          'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-night-100 backdrop-blur-md transition-all duration-200',
          'hover:border-brand-400/40 hover:bg-brand-500/15 hover:text-white',
          'disabled:opacity-40 disabled:hover:border-white/10 disabled:hover:bg-white/5',
          className,
        )}
        {...rest}
      >
        <Icon className="h-4 w-4" />
      </button>
    );
  },
);
ControlButton.displayName = 'ControlButton';

export const CarouselPrevious = forwardRef<HTMLButtonElement, ControlProps>((props, ref) => (
  <ControlButton ref={ref} direction="prev" {...props} />
));
CarouselPrevious.displayName = 'CarouselPrevious';

export const CarouselNext = forwardRef<HTMLButtonElement, ControlProps>((props, ref) => (
  <ControlButton ref={ref} direction="next" {...props} />
));
CarouselNext.displayName = 'CarouselNext';

export const CarouselDots = ({ className }: { className?: string }) => {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel();
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {scrollSnaps.map((_, idx) => {
        const active = idx === selectedIndex;
        return (
          <button
            // eslint-disable-next-line react/no-array-index-key
            key={idx}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => scrollTo(idx)}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              active ? 'w-6 bg-brand-400' : 'w-1.5 bg-white/20 hover:bg-white/40',
            )}
          />
        );
      })}
    </div>
  );
};
