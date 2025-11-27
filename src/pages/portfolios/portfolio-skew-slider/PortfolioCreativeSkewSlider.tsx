"use client";
import PortfolioThumbSliderHeader from '@/layouts/headers/PortfolioThumbSliderHeader';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import { skewSliderData } from '@/data/portfolioTwoData';
import { ArrowNextPrevIcon } from '@/svg/ArrowIcons';
import { useSkewSlider } from '@/hooks/useSkewSlider';
import Link from 'next/link';

const PortfolioCreativeSkewSlider = () => {
    const { sliderRef, slideNumberRef, next, prev } = useSkewSlider();

    return (
        <CursorAndBackgroundProvider bgColor='#000'>
            {/* -- Begin magic cursor -- */}
            <div id="magic-cursor" className="cursor-bg-blue">
                <div id="ball"></div>
            </div>

            {/* Global Components */}
            <BackToTop />
            <PortfolioThumbSliderHeader />

            <main className="skew-slider-main">
                <div className="skew-slider-area">
                    {/* Black background layer */}
                    <div className="skew-slider-bg"></div>

                    {/* Slider container */}
                    <div className="skew-slider-wrap" ref={sliderRef}>
                        {skewSliderData.map((slide, index) => {
                            const imgSrc = typeof (slide as any).image === 'string' ? (slide as any).image : (slide as any).image?.src ?? '';
                            return (
                                <div key={index} className="skew-slider-item slide">
                                    <div
                                        className="slide__img"
                                        style={{ backgroundImage: `url(${imgSrc})` }}
                                    ></div>
                                    <div className="skew-slider-content">
                                        <span>{(slide as any).category}</span>
                                        <h4>
                                            {(slide as any).title[0]}<br />
                                            {(slide as any).isSpanInTitle ? (
                                                <span>{(slide as any).title[1]}</span>
                                            ) : (
                                                (slide as any).title[1]
                                            )}
                                        </h4>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Fixed position controls (won't be affected by slide animations) */}
                    <div className="skew-slider-controls">
                        <div className="tp-portfolio-slider__copyright">
                            <p>Need custom labels? <Link href="/contact">Get in Touch.</Link></p>
                        </div>

                        <div className="tp-portfolio-slider__social">
                            {['Fb', 'In', 'Be'].map((social, index) => (
                                <Link key={index} href="#">{social}</Link>
                            ))}
                        </div>

                        <div className="skew-slider-arrow slides-nav">
                            <button onClick={prev} className="skew-slider-prev d-flex align-items-center">
                                <span className="icon-1"><ArrowNextPrevIcon direction="left" /></span>
                                <span className="ml-5">Prev</span>
                            </button>
                            <button onClick={next} className="skew-slider-next d-flex align-items-center">
                                <span className="mr-5">Next</span>
                                <span className="icon-2"><ArrowNextPrevIcon direction="right" /></span>
                            </button>
                        </div>

                        <div className="slides-numbers-wrap">
                            <div className="slides-numbers">
                                <span className="active text-1" ref={slideNumberRef}>01</span>
                                <span className="text-2">/</span>
                                <span className="text-3">{skewSliderData.length.toString().padStart(2, '0')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </CursorAndBackgroundProvider>
    );
};

export default PortfolioCreativeSkewSlider;