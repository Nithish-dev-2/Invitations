import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';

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
  bgImage = '/invitation-6/assets/rsvp/rsvp-background.png',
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

  // Viewport detection: animate paper emergence once envelope is visible to user eye
  const envelopeRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isEnvelopeInView = useInView(envelopeRef, {
    once: true,
    amount: 0.22,
  });

  // Preload all 6 RSVP assets
  useEffect(() => {
    const assets = [
      bgImage,
      '/invitation-6/assets/rsvp/rsvp-envelope-back.png',
      '/invitation-6/assets/rsvp/rsvp-envelope-front.png',
      '/invitation-6/assets/rsvp/rsvp-envelope-flap.png',
      '/invitation-6/assets/rsvp/rsvp-letter-paper.png',
      '/invitation-6/assets/rsvp/rsvp-shell-sprig.png',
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
          Seamless transition melting smoothly from Gallery section above
          ===================================================================== */}
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none -z-10"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 40px, black 110px, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 40px, black 110px, black 100%)',
        }}
        loading="eager"
      />

      {/* Smooth Continuous Transition from Gallery Section Above */}
      <div
        className="absolute inset-x-0 top-0 h-40 sm:h-48 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(180, 218, 246, 0.95) 0%, rgba(195, 226, 248, 0.7) 35%, rgba(228, 241, 252, 0.35) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* =====================================================================
          2. HEADER TYPOGRAPHY (Clean, elegant, no flanking lines, signature script)
          ===================================================================== */}
      <div className="w-full max-w-[420px] px-4 flex flex-col items-center text-center mb-5 sm:mb-6 pointer-events-none">
        {/* Clean RSVP Tag */}
        <span className="font-['Montserrat',sans-serif] text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#14345e] uppercase">
          RSVP
        </span>

        {/* Main Heading: Perfectly aligned balanced 2-line title matching website section headings */}
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] italic font-normal text-[36px] sm:text-[44px] text-[#0d2240] leading-[1.08] mt-1 mb-1.5 select-none">
          <span className="block">Send a little</span>
          <span className="block">love back</span>
        </h2>

        {/* Supporting Line */}
        <p className="font-['Cormorant_Garamond',serif] italic text-[15.5px] sm:text-[17px] text-[#163863] leading-snug m-0 opacity-95">
          We would love to celebrate with you.
        </p>
      </div>

      {/* =====================================================================
          3. ENVELOPE + LETTER ARTBOARD (Emerges from pocket once visible to eye)
          ===================================================================== */}
      <div
        ref={envelopeRef}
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
            style={{ bottom: '82px' }}
          >
            <svg
              viewBox="36 56 1182 591"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-6/assets/rsvp/rsvp-envelope-flap.png"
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
            style={{ bottom: '0px' }}
          >
            <svg
              viewBox="74 524 1109 655"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-6/assets/rsvp/rsvp-envelope-back.png"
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
              ================================================================= */}
          <motion.div
            className="relative w-[88%] max-w-[314px] z-10 flex flex-col items-center"
            style={{ marginBottom: '-110px' }}
            initial={shouldReduceMotion ? false : { y: 130, opacity: 0.35, scale: 0.97 }}
            animate={
              isEnvelopeInView
                ? { y: 0, opacity: 1, scale: 1 }
                : shouldReduceMotion
                ? { y: 0, opacity: 1, scale: 1 }
                : { y: 130, opacity: 0.35, scale: 0.97 }
            }
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.15,
            }}
          >
            <div className="relative w-full filter drop-shadow-[0_10px_24px_rgba(13,34,64,0.14)]">
              {/* Paper Background SVG (Authentic deckled edges - height tuned so bottom never peeks out) */}
              <svg
                viewBox="42 74 1004 1322"
                className="w-full h-[440px] block pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <image
                  href="/invitation-6/assets/rsvp/rsvp-letter-paper.png"
                  x="0"
                  y="0"
                  width="1086"
                  height="1448"
                  preserveAspectRatio="none"
                />
              </svg>

              {/* Form Content Overlay on Paper */}
              <div className="absolute inset-0 px-5 pt-6 pb-6 flex flex-col justify-start text-left box-border">
                {/* SUCCESS STATE */}
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-4 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f6f0e2] border border-[#c59e4e]/50 flex items-center justify-center text-[#c59e4e] mb-2.5">
                      <svg
                        width="20"
                        height="20"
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
                    <h4 className="font-['Cormorant_Garamond',serif] text-[24px] font-semibold text-[#0d2240] m-0 leading-tight">
                      Thank You, {formData.name}!
                    </h4>
                    <p className="font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16px] text-[#1e3450] mt-2 mb-4 leading-relaxed">
                      {formData.attendance === 'yes'
                        ? `Your RSVP for ${formData.guests} ${
                            formData.guests === 1 ? 'guest' : 'guests'
                          } has been joyfully recorded. We cannot wait to celebrate with you!`
                        : 'Your warm wishes have been lovingly received. We will deeply miss your presence on our special day.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="px-4 py-1.5 border border-[#c59e4e]/60 rounded-md bg-[#faf5ea] hover:bg-[#f6efe0] text-[#0d2240] font-['Montserrat',sans-serif] text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      Edit Response
                    </button>
                  </motion.div>
                ) : (
                  /* LIVE FORM */
                  <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                    {/* FIELD 1: Your name */}
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="block font-['Cormorant_Garamond',serif] text-[16.5px] font-semibold text-[#0d2240] leading-none mb-1.5"
                      >
                        Your name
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
                        className={`w-full box-border bg-transparent border-0 border-b ${
                          errors.name ? 'border-red-500' : 'border-[#c59e4e]/70'
                        } py-1 px-0 font-['Cormorant_Garamond',serif] text-[16px] text-[#0d2240] placeholder-[#8a9bb0] focus:border-[#0d2240] focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p className="font-['Montserrat',sans-serif] text-[10.5px] text-red-600 font-medium mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* FIELD 2: Will you join us? */}
                    <div>
                      <span
                        id="rsvp-attendance-label"
                        className="block font-['Cormorant_Garamond',serif] text-[16.5px] font-semibold text-[#0d2240] leading-none mb-2"
                      >
                        Will you join us?
                      </span>
                      
                      <div
                        role="radiogroup"
                        aria-labelledby="rsvp-attendance-label"
                        className="space-y-1.5"
                      >
                        {/* Option 1: Joyfully accepts */}
                        <label
                          className={`flex items-center gap-3 px-3.5 py-2 rounded-lg border cursor-pointer transition-all ${
                            formData.attendance === 'yes'
                              ? 'border-[#c59e4e] bg-[#fbf7ee] shadow-sm'
                              : 'border-[#d5dee8] bg-white/70 hover:bg-white/90'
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
                          <div
                            aria-hidden="true"
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              formData.attendance === 'yes'
                                ? 'border-[#c59e4e]'
                                : 'border-[#a4b4c5]'
                            }`}
                          >
                            {formData.attendance === 'yes' && (
                              <div className="w-2 h-2 rounded-full bg-[#c59e4e]" />
                            )}
                          </div>
                          <span className="font-['Cormorant_Garamond',serif] text-[16px] font-semibold text-[#0d2240]">
                            Joyfully accepts
                          </span>
                        </label>

                        {/* Option 2: Regretfully declines */}
                        <label
                          className={`flex items-center gap-3 px-3.5 py-2 rounded-lg border cursor-pointer transition-all ${
                            formData.attendance === 'no'
                              ? 'border-[#c59e4e] bg-[#fbf7ee] shadow-sm'
                              : 'border-[#d5dee8] bg-white/70 hover:bg-white/90'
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
                          <div
                            aria-hidden="true"
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              formData.attendance === 'no'
                                ? 'border-[#c59e4e]'
                                : 'border-[#a4b4c5]'
                            }`}
                          >
                            {formData.attendance === 'no' && (
                              <div className="w-2 h-2 rounded-full bg-[#c59e4e]" />
                            )}
                          </div>
                          <span className="font-['Cormorant_Garamond',serif] text-[16px] font-medium text-[#1e3450]">
                            Regretfully declines
                          </span>
                        </label>
                      </div>
                      {errors.attendance && (
                        <p className="font-['Montserrat',sans-serif] text-[10.5px] text-red-600 font-medium mt-1">
                          {errors.attendance}
                        </p>
                      )}
                    </div>

                    {/* FIELD 3: Number of guests (Shown only when accepting) */}
                    <AnimatePresence initial={false}>
                      {formData.attendance === 'yes' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <label
                            id="rsvp-guests-label"
                            className="block font-['Cormorant_Garamond',serif] text-[16.5px] font-semibold text-[#0d2240] leading-none mb-1.5"
                          >
                            Number of guests
                          </label>
                          <div
                            aria-labelledby="rsvp-guests-label"
                            className="inline-flex items-center border border-[#c59e4e] rounded-lg bg-[#fbf7ee] h-[36px] overflow-hidden"
                          >
                            <button
                              type="button"
                              aria-label="Decrease guest count"
                              disabled={formData.guests <= 1}
                              onClick={handleDecrementGuests}
                              className="w-9 h-full flex items-center justify-center border-none bg-transparent text-[18px] text-[#0d2240] hover:bg-[#c59e4e]/10 active:bg-[#c59e4e]/20 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                              −
                            </button>
                            <div className="w-[1px] h-4 bg-[#c59e4e]/50" />
                            <span className="w-10 text-center font-['Cormorant_Garamond',serif] text-[17px] font-semibold text-[#0d2240] [font-variant-numeric:tabular-nums]">
                              {formData.guests}
                            </span>
                            <div className="w-[1px] h-4 bg-[#c59e4e]/50" />
                            <button
                              type="button"
                              aria-label="Increase guest count"
                              disabled={formData.guests >= maxGuests}
                              onClick={handleIncrementGuests}
                              className="w-9 h-full flex items-center justify-center border-none bg-transparent text-[18px] text-[#0d2240] hover:bg-[#c59e4e]/10 active:bg-[#c59e4e]/20 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* SUBMIT BUTTON */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-5 bg-[#0e274a] hover:bg-[#13325c] active:bg-[#091b33] text-white font-['Cormorant_Garamond',serif] text-[17.5px] font-semibold tracking-[0.04em] rounded-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(14,39,74,0.24)] disabled:opacity-60 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span>Submitting...</span>
                        ) : (
                          <>
                            <span>Send RSVP</span>
                            <span className="text-[16px] text-[#c59e4e] font-normal" aria-hidden="true">
                              →
                            </span>
                          </>
                        )}
                      </button>
                    </div>

                    {errors.submit && (
                      <p className="font-['Montserrat',sans-serif] text-[11px] text-red-600 font-medium text-center mt-1">
                        {errors.submit}
                      </p>
                    )}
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
          <div className="relative w-full max-w-[358px] z-20 pointer-events-none filter drop-shadow-[0_8px_20px_rgba(13,34,64,0.18)]">
            <svg
              viewBox="65 352 1407 563"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href="/invitation-6/assets/rsvp/rsvp-envelope-front.png"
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
                  href="/invitation-6/assets/rsvp/rsvp-shell-sprig.png"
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
    </section>
  );
};

export default RsvpSection;
