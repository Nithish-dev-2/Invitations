import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export interface RsvpFormData {
  name: string;
  attendance: 'yes' | 'no';
  guests: number;
}

export interface RsvpSectionProps {
  className?: string;
  maxGuests?: number;
  initialGuests?: number;
  onSubmit?: (data: RsvpFormData) => Promise<boolean | void>;
  bgImage?: string;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  className = '',
  maxGuests = 5,
  initialGuests = 2,
  onSubmit,
  bgImage = '/invitation-7/assets/rsvp/rsvp-background.webp',
}) => {
  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    attendance: 'yes' | 'no' | '';
    guests: number;
  }>({
    name: '',
    attendance: 'yes',
    guests: initialGuests,
  });

  const [errors, setErrors] = useState<{
    name?: string;
    attendance?: string;
    submit?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Viewport detection: animate paper emergence as soon as the bottom envelope pocket enters view
  const envelopeBottomRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isEnvelopeInView = useInView(envelopeBottomRef, {
    once: true,
    amount: 0.25,
  });

  // Preload all 6 RSVP assets
  useEffect(() => {
    const assets = [
      bgImage,
      '/invitation-7/assets/rsvp/rsvp-envelope-back.webp',
      '/invitation-7/assets/rsvp/rsvp-envelope-front.webp',
      '/invitation-7/assets/rsvp/rsvp-envelope-flap.webp',
      '/invitation-7/assets/rsvp/rsvp-letter-paper.webp',
      '/invitation-7/assets/rsvp/rsvp-shell-sprig.webp',
    ];
    assets.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [bgImage]);

  // Stepper Handlers
  const handleDecrementGuests = () => {
    setFormData((prev) => ({
      ...prev,
      guests: Math.max(1, prev.guests - 1),
    }));
  };

  const handleIncrementGuests = () => {
    setFormData((prev) => ({
      ...prev,
      guests: Math.min(maxGuests, prev.guests + 1),
    }));
  };

  // Validation & Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const newErrors: { name?: string; attendance?: string } = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }
    if (!formData.attendance) {
      newErrors.attendance = 'Please select whether you will attend';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      if (newErrors.name) {
        nameInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const submitPayload: RsvpFormData = {
      name: formData.name.trim(),
      attendance: formData.attendance as 'yes' | 'no',
      guests: formData.attendance === 'yes' ? formData.guests : 0,
    };

    try {
      if (onSubmit) {
        await onSubmit(submitPayload);
      } else {
        // Fallback simulation
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setIsSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setErrors({ submit: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="Wedding RSVP Section"
      className={`relative w-full overflow-visible select-none -mt-4 sm:-mt-6 pt-8 pb-14 sm:pt-10 sm:pb-18 flex flex-col items-center justify-start ${className}`}
    >
      {/* =====================================================================
          1. CONTINUOUS WATERCOLOR BACKGROUND TEXTURE
          Direct seamless continuity from Gallery section above (no fade)
          ===================================================================== */}
      <img decoding="async"
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none -z-10"
        loading="lazy"
      />

      {/* =====================================================================
          2. HEADER TYPOGRAPHY (Matching Gallery Section Design & Typography)
          ===================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] px-4 flex flex-col items-center text-center mb-6 sm:mb-8 pointer-events-none"
      >
        {/* Eyebrow: RSVP */}
        <span className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] tracking-[0.28em] uppercase text-[#8a5f0f] font-bold mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
          RSVP
        </span>

        {/* Main Heading: Celebrate With Us */}
        <h2 className="font-['Cormorant_Garamond',serif] font-bold text-[34px] sm:text-[42px] leading-tight text-[#071830] tracking-[-0.01em] mt-1 mb-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
          Celebrate With Us
        </h2>

        {/* Delicate Gold Divider: — ◆ — */}
        <div className="flex items-center justify-center gap-2.5 w-[140px] sm:w-[170px] my-1.5">
          <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f]" />
          <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
        </div>

        {/* Supporting Line */}
        <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[18px] text-[#0f2c52] italic font-semibold leading-relaxed max-w-[340px] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
          Your presence would bring us the greatest joy.
        </p>
      </motion.div>

      {/* =====================================================================
          3. ENVELOPE + LETTER ARTBOARD (Emerges from pocket once visible to eye)
          ===================================================================== */}
      <div
        className="relative w-full max-w-[360px] px-3 sm:px-4 flex flex-col items-center"
      >
        <div
          className="relative w-full flex flex-col items-center justify-start"
          style={{
            clipPath: 'inset(-600px -100px 0px -100px)',
          }}
        >
          
          {/* =================================================================
              LAYER 1: ENVELOPE FLAP & REAR BODY (Behind the ivory paper)
              Visible on left and right sides of the letter
              ================================================================= */}
          {/* Open Triangular Flap with gold interior lining */}
          <div
            className="absolute left-1/2 -translate-x-1/2 w-full max-w-[358px] pointer-events-none z-1"
            style={{
              bottom: '82px',
              filter: 'contrast(1.18) saturate(1.55) brightness(0.92) drop-shadow(0 6px 16px rgba(10,30,56,0.18))',
            }}
          >
            <svg
              viewBox="36 56 1182 591"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-7/assets/rsvp/rsvp-envelope-flap.webp"
                x="0"
                y="0"
                width="1254"
                height="1254"
              />
            </svg>
          </div>

          {/* Envelope Rear Body */}
          <div
            className="absolute left-1/2 -translate-x-1/2 w-full max-w-[358px] pointer-events-none z-2"
            style={{
              bottom: '0px',
              filter: 'contrast(1.18) saturate(1.55) brightness(0.92) drop-shadow(0 6px 20px rgba(10,30,56,0.22))',
            }}
          >
            <svg
              viewBox="74 524 1109 655"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-7/assets/rsvp/rsvp-envelope-back.webp"
                x="0"
                y="0"
                width="1254"
                height="1254"
              />
            </svg>
          </div>

          {/* =================================================================
              LAYER 2: IVORY HANDMADE PAPER WITH LIVE HTML FORM
              Emerges smoothly upwards out of bottom envelope once in view!
              Resting at y: 0 so bottom stays deep inside pocket while button is 100% visible!
              ================================================================= */}
          <motion.div
            className="relative w-[88%] max-w-[314px] z-10 flex flex-col items-center"
            style={{ marginBottom: '-110px' }}
            initial={shouldReduceMotion ? false : { y: 130, opacity: 0.45, scale: 0.98 }}
            animate={
              isEnvelopeInView
                ? { y: 0, opacity: 1, scale: 1 }
                : shouldReduceMotion
                ? { y: 0, opacity: 1, scale: 1 }
                : { y: 130, opacity: 0.45, scale: 0.98 }
            }
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.06,
            }}
          >
            <div className="relative w-full filter drop-shadow-[0_10px_24px_rgba(13,34,64,0.14)]">
              {/* Paper Background SVG (Authentic deckled edges - height tuned so bottom never peeks out) */}
              <svg
                viewBox="42 74 1004 1322"
                className="w-full h-[462px] block pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <image
                  href="/invitation-7/assets/rsvp/rsvp-letter-paper.webp"
                  x="0"
                  y="0"
                  width="1086"
                  height="1448"
                  preserveAspectRatio="none"
                />
              </svg>

              {/* Form Content Overlay on Paper */}
              <div className="absolute inset-0 px-4 pt-6 pb-4 sm:px-5 sm:pt-6.5 sm:pb-4 flex flex-col justify-start text-left box-border">
                {/* SUCCESS STATE */}
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8 text-center flex flex-col items-center justify-center my-auto"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#f6f0e2] border-[1.5px] border-[#c59e4e] flex items-center justify-center text-[#c59e4e] mb-3 shadow-[0_2px_8px_rgba(197,158,78,0.25)]">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h4 className="font-['Cormorant_Garamond',serif] text-[25px] font-semibold text-[#0d2240] m-0 leading-tight">
                      Thank You, {formData.name}!
                    </h4>
                    <p className="font-['Cormorant_Garamond',serif] italic text-[15.5px] sm:text-[16.5px] text-[#1e3450] mt-2 mb-5 leading-relaxed">
                      {formData.attendance === 'yes'
                        ? `Your RSVP for ${formData.guests} ${
                            formData.guests === 1 ? 'guest' : 'guests'
                          } has been joyfully recorded. We cannot wait to celebrate with you!`
                        : 'Your warm wishes have been lovingly received. We will deeply miss your presence on our special day.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="px-5 py-2 border-[1.5px] border-[#c59e4e] rounded-[8px] bg-[#faf5ea] hover:bg-[#f6efe0] text-[#0d2240] font-['Montserrat',sans-serif] text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer shadow-[0_1px_3px_rgba(197,158,78,0.15)]"
                    >
                      Edit Response
                    </button>
                  </motion.div>
                ) : (
                  /* LIVE FORM - CLEAN, SHARP, BESPOKE GOLD-BORDERED WEDDING STATIONERY */
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-start space-y-3.5">
                    {/* FIELD 1: Your name */}
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="block font-['Cormorant_Garamond',serif] text-[16px] font-semibold text-[#071830] tracking-[0.02em] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="rsvp-name"
                        ref={nameInputRef}
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        className={`w-full box-border bg-[#fffefc] border-[1.5px] ${
                          errors.name ? 'border-red-500' : 'border-[#c59e4e]'
                        } rounded-[8px] py-2 px-3.5 font-['Cormorant_Garamond',serif] text-[16.5px] text-[#071830] placeholder-[#8c9cae] italic focus:bg-white focus:border-[#a88030] focus:ring-1 focus:ring-[#c59e4e] focus:outline-none transition-all shadow-[0_1px_3px_rgba(197,158,78,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]`}
                      />
                      {errors.name && (
                        <p className="font-['Montserrat',sans-serif] text-[10px] text-red-600 font-medium mt-0.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* FIELD 2: Will you join us? */}
                    <div>
                      <span
                        id="rsvp-attendance-label"
                        className="block font-['Cormorant_Garamond',serif] text-[16px] font-semibold text-[#071830] tracking-[0.02em] mb-2"
                      >
                        Will you join us?
                      </span>
                      
                      <div
                        role="radiogroup"
                        aria-labelledby="rsvp-attendance-label"
                        className="space-y-2.5"
                      >
                        {/* Option 1: Joyfully accepts */}
                        <label
                          className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-[8px] transition-all cursor-pointer select-none ${
                            formData.attendance === 'yes'
                              ? 'border-[1.5px] border-[#c59e4e] bg-gradient-to-r from-[#fffcf6] via-[#fbf6ea] to-[#fffcf6] shadow-[0_2px_10px_rgba(197,158,78,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]'
                              : 'border-[1.5px] border-[#c59e4e]/45 bg-[#fffefc] hover:border-[#c59e4e] hover:bg-[#fffdf8] shadow-[0_1px_3px_rgba(197,158,78,0.08)]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="rsvp-attendance"
                            value="yes"
                            checked={formData.attendance === 'yes'}
                            onChange={() => {
                              setFormData((prev) => ({ ...prev, attendance: 'yes' }));
                              if (errors.attendance) {
                                setErrors((prev) => ({ ...prev, attendance: undefined }));
                              }
                            }}
                            className="sr-only"
                          />
                          <div className="flex items-center gap-2.5">
                            <div
                              aria-hidden="true"
                              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                                formData.attendance === 'yes'
                                  ? 'border-[1.8px] border-[#c59e4e] bg-gradient-to-br from-[#fff9ed] to-[#f4e5c3] shadow-[0_1px_3px_rgba(197,158,78,0.35)]'
                                  : 'border-[1.5px] border-[#c59e4e]/60 bg-white'
                              }`}
                            >
                              {formData.attendance === 'yes' && (
                                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#dfb758] via-[#c59e4e] to-[#9e762c] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.15)]" />
                              )}
                            </div>
                            <span
                              className={`font-['Cormorant_Garamond',serif] text-[16.5px] sm:text-[17px] leading-none ${
                                formData.attendance === 'yes'
                                  ? 'font-bold text-[#071830]'
                                  : 'font-semibold text-[#1a3350]'
                              }`}
                            >
                              Joyfully accepts
                            </span>
                          </div>
                          {formData.attendance === 'yes' && (
                            <span className="text-[#c59e4e] text-xs font-bold mr-0.5 filter drop-shadow-[0_1px_2px_rgba(197,158,78,0.3)]">✦</span>
                          )}
                        </label>

                        {/* Option 2: Regretfully declines */}
                        <label
                          className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-[8px] transition-all cursor-pointer select-none ${
                            formData.attendance === 'no'
                              ? 'border-[1.5px] border-[#c59e4e] bg-gradient-to-r from-[#fffcf6] via-[#fbf6ea] to-[#fffcf6] shadow-[0_2px_10px_rgba(197,158,78,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]'
                              : 'border-[1.5px] border-[#c59e4e]/45 bg-[#fffefc] hover:border-[#c59e4e] hover:bg-[#fffdf8] shadow-[0_1px_3px_rgba(197,158,78,0.08)]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="rsvp-attendance"
                            value="no"
                            checked={formData.attendance === 'no'}
                            onChange={() => {
                              setFormData((prev) => ({ ...prev, attendance: 'no' }));
                              if (errors.attendance) {
                                setErrors((prev) => ({ ...prev, attendance: undefined }));
                              }
                            }}
                            className="sr-only"
                          />
                          <div className="flex items-center gap-2.5">
                            <div
                              aria-hidden="true"
                              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                                formData.attendance === 'no'
                                  ? 'border-[1.8px] border-[#c59e4e] bg-gradient-to-br from-[#fff9ed] to-[#f4e5c3] shadow-[0_1px_3px_rgba(197,158,78,0.35)]'
                                  : 'border-[1.5px] border-[#c59e4e]/60 bg-white'
                              }`}
                            >
                              {formData.attendance === 'no' && (
                                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#dfb758] via-[#c59e4e] to-[#9e762c] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.15)]" />
                              )}
                            </div>
                            <span
                              className={`font-['Cormorant_Garamond',serif] text-[16.5px] sm:text-[17px] leading-none ${
                                formData.attendance === 'no'
                                  ? 'font-bold text-[#071830]'
                                  : 'font-semibold text-[#1a3350]'
                              }`}
                            >
                              Regretfully declines
                            </span>
                          </div>
                          {formData.attendance === 'no' && (
                            <span className="text-[#c59e4e] text-xs font-bold mr-0.5 filter drop-shadow-[0_1px_2px_rgba(197,158,78,0.3)]">✦</span>
                          )}
                        </label>
                      </div>
                      {errors.attendance && (
                        <p className="font-['Montserrat',sans-serif] text-[10px] text-red-600 font-medium mt-0.5">
                          {errors.attendance}
                        </p>
                      )}
                    </div>

                    {/* FIELD 3: DYNAMIC ROW - SHARP GOLD BORDERED GUEST COUNTER OR DECLINED NOTE */}
                    {formData.attendance === 'yes' ? (
                      <div className="w-full flex items-center justify-between px-3.5 py-2 rounded-[8px] border-[1.5px] border-[#c59e4e] bg-gradient-to-r from-[#fffefc] via-[#fdfbf6] to-[#fffefc] shadow-[0_1px_4px_rgba(197,158,78,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]">
                        <label
                          id="rsvp-guests-label"
                          className="font-['Cormorant_Garamond',serif] text-[16.5px] font-bold text-[#071830] leading-none"
                        >
                          Number of guests
                        </label>
                        <div
                          aria-labelledby="rsvp-guests-label"
                          className="inline-flex items-center rounded-full border-[1.5px] border-[#c59e4e] bg-gradient-to-b from-[#fffefc] via-[#f8f1e2] to-[#eee2c9] p-0.5 shadow-[inset_0_1px_2px_rgba(197,158,78,0.25),0_1px_3px_rgba(0,0,0,0.06)] h-[32px]"
                        >
                          <button
                            type="button"
                            aria-label="Decrease guest count"
                            disabled={formData.guests <= 1}
                            onClick={handleDecrementGuests}
                            className="w-[22px] h-[22px] rounded-full flex items-center justify-center bg-white border border-[#c59e4e] text-[#071830] hover:bg-[#c59e4e] hover:text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer text-[14px] font-bold"
                          >
                            −
                          </button>
                          <span className="min-w-[28px] px-1 text-center font-['Cormorant_Garamond',serif] text-[17.5px] font-bold text-[#071830] [font-variant-numeric:tabular-nums]">
                            {formData.guests}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase guest count"
                            disabled={formData.guests >= maxGuests}
                            onClick={handleIncrementGuests}
                            className="w-[22px] h-[22px] rounded-full flex items-center justify-center bg-white border border-[#c59e4e] text-[#071830] hover:bg-[#c59e4e] hover:text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer text-[14px] font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-[8px] border-[1.5px] border-[#c59e4e] bg-[#fffefc] shadow-[0_1px_3px_rgba(197,158,78,0.12)]">
                        <span className="text-[#c59e4e] text-xs">✦</span>
                        <p className="font-['Cormorant_Garamond',serif] italic text-[14.5px] text-[#071830] leading-none m-0">
                          We will miss your presence at our celebration.
                        </p>
                      </div>
                    )}

                    {/* SUBMIT BUTTON - FULLY VISIBLE WITH CRISP GOLD BORDER */}
                    <div className="pt-3 sm:pt-3.5">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full py-2.5 sm:py-3 px-4 rounded-[8px] border-[1.5px] border-[#c59e4e] bg-gradient-to-r from-[#06162d] via-[#0d274c] to-[#06162d] hover:border-[#f3ce7a] hover:from-[#0a1e3b] hover:via-[#133566] hover:to-[#0a1e3b] active:scale-[0.99] text-[#fffdf7] font-['Cormorant_Garamond',serif] text-[17.5px] font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-3 shadow-[0_4px_16px_rgba(7,24,48,0.35),0_0_10px_rgba(197,158,78,0.25)] hover:shadow-[0_6px_22px_rgba(197,158,78,0.40)] disabled:opacity-60 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span className="italic lowercase tracking-normal text-[15px]">Submitting...</span>
                        ) : (
                          <>
                            <span>Send RSVP</span>
                            <span
                              className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f5d98a] via-[#d4af37] to-[#9b722b] text-[#071830] font-bold text-[13px] flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.35)] group-hover:translate-x-1 transition-transform"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          </>
                        )}
                      </button>
                      {errors.submit && (
                        <p className="font-['Montserrat',sans-serif] text-[10px] text-red-600 font-medium text-center mt-1">
                          {errors.submit}
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

          {/* =================================================================
              LAYER 3: ENVELOPE FRONT POCKET
              Positioned in flow so the envelope bottom is the true bottom.
              Paper bottom rests comfortably INSIDE, never exceeding pocket bottom!
              ================================================================= */}
          <div
            ref={envelopeBottomRef}
            className="relative w-full max-w-[358px] z-20 pointer-events-none"
            style={{
              filter: 'contrast(1.18) saturate(1.55) brightness(0.92) drop-shadow(0 8px 22px rgba(10,30,56,0.22))',
            }}
          >
            <svg
              viewBox="65 352 1407 563"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-7/assets/rsvp/rsvp-envelope-front.webp"
                x="0"
                y="0"
                width="1536"
                height="1024"
              />
            </svg>

            {/* LAYER 4: SHELL SPRIG (Lower-left corner of the envelope pocket) */}
            <div
              className="absolute bottom-1.5 -left-3.5 sm:-left-4 w-[110px] sm:w-[118px] z-30 pointer-events-none filter drop-shadow-[0_4px_10px_rgba(13,34,64,0.18)]"
              aria-hidden="true"
            >
              <svg
                viewBox="65 86 1147 1102"
                className="w-full h-auto block"
                preserveAspectRatio="xMidYMid meet"
              >
                <image
                  href="/invitation-7/assets/rsvp/rsvp-shell-sprig.webp"
                  x="0"
                  y="0"
                  width="1254"
                  height="1254"
                />
              </svg>
            </div>
          </div>

        </div>

        {/* =====================================================================
            FOOTER SENTIMENT: "With love, we await your reply."
            ===================================================================== */}
        <div className="flex flex-col items-center text-center mt-6 sm:mt-7 pointer-events-none">
          <p className="font-['Cormorant_Garamond',serif] italic text-[16.5px] sm:text-[18px] text-[#102a4e] opacity-95 m-0 leading-relaxed">
            With love, we await your reply.
          </p>
          <div className="flex items-center justify-center gap-2 mt-1.5 opacity-80">
            <div className="w-4 h-[1px] bg-[#c59e4e]" />
            <div className="w-1.5 h-1.5 bg-[#c59e4e] rotate-45" />
            <div className="w-4 h-[1px] bg-[#c59e4e]" />
          </div>
        </div>

      </div>

      {/* Seamless blend into Wedding Footer below */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 sm:h-40 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(216, 237, 253, 0.5) 45%, #d8edfd 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
};

export default RsvpSection;
