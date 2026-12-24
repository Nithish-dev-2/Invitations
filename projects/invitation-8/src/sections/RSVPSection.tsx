import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  X,
  Heart,
  User,
  Users,
  UtensilsCrossed,
  MessageSquare,
  ChevronDown,
  Plus,
  Minus,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';
import { LuxurySelect } from '../components/LuxurySelect';

export interface RSVPFormData {
  fullName: string;
  attendance: 'attending' | 'declining';
  guestCount: number;
  dietary: string;
  message?: string;
}

export const RSVPSection: React.FC = () => {
  const { event, rsvpOptions } = weddingData;
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<RSVPFormData | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<RSVPFormData>({
    defaultValues: {
      fullName: '',
      attendance: 'attending',
      guestCount: 1,
      dietary: 'No Restrictions',
      message: '',
    },
  });

  const attendanceValue = watch('attendance');
  const guestCountValue = watch('guestCount');
  const dietaryValue = watch('dietary');

  // Lock document scroll while modal is active
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  // Close modal on Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const onSubmit: SubmitHandler<RSVPFormData> = async (data) => {
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      setSubmittedData(data);
      if (data.attendance === 'attending') {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6F2335', '#B86670', '#D8B17C', '#F4E7DF'],
        });
      }
    } catch {
      setSubmissionError('Unable to submit your RSVP. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative z-10 w-full pt-24 sm:pt-28 pb-2 sm:pb-3 bg-[#F4E7DF] text-[#321D20] overflow-visible select-none"
      aria-label="RSVP Form"
    >
      {/* Background artwork */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/invitation-8/assets/blush-watercolor-stationery-background.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      />

      <div className="absolute inset-0 pointer-events-none bg-[#fffaf5]/15" />

      <div className="relative z-20 max-w-xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        {/* Title: RSVP */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-editorial text-[38px] sm:text-[48px] md:text-[54px] text-[#240B11] font-normal leading-tight tracking-normal mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.4)]"
        >
          RSVP
        </motion.h2>

        {/* Subtitle: WE WOULD LOVE TO HEAR FROM YOU */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="font-sans text-[11px] sm:text-[12.5px] uppercase tracking-[0.24em] font-normal text-[#6B4F55]"
        >
          WE WOULD LOVE TO HEAR FROM YOU
        </motion.p>

        {/* Gold Divider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.16 }}
          className="w-10 sm:w-12 h-[1.5px] bg-[#C89B53] my-3 sm:my-3.5 rounded-full"
        />

        {/* Description Paragraph matching exact wording in reference */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="text-[12.5px] sm:text-[14px] text-[#553F44] font-sans font-normal leading-relaxed max-w-[340px] sm:max-w-md mx-auto my-3 sm:my-4"
        >
          Kindly confirm your attendance by {event.rsvpDeadline}. Please also let us know of any dietary requirements or special requests.
        </motion.p>

        {/* Trigger Button: SUBMIT YOUR RSVP → (Opens Modal Popup) */}
        <motion.button
          type="button"
          onClick={() => setIsModalOpen(true)}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mt-2 sm:mt-3 py-3.5 sm:py-4 px-8 sm:px-10 bg-[#5C1E2A] hover:bg-[#4E1722] text-[#F4E7DF] rounded-[6px] text-xs sm:text-[13px] uppercase tracking-[0.22em] font-sans font-medium inline-flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_4px_16px_rgba(92,30,42,0.25)] hover:shadow-[0_8px_24px_rgba(92,30,42,0.35)] cursor-pointer group"
        >
          <span>{submittedData ? 'VIEW / EDIT YOUR RSVP' : 'SUBMIT YOUR RSVP'}</span>
          <ArrowRight className="w-4 h-4 text-[#D8B17C] group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Subtle Gold Diamond Ornament Below Button with lines on both sides */}
        <div className="mt-2.5 sm:mt-3 flex items-center justify-center gap-2.5 sm:gap-3.5">
          <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#C89B53]/60 to-[#C89B53]/85" />
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C89B53]/85 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" />
          </svg>
          <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#C89B53]/60 to-[#C89B53]/85" />
        </div>
      </div>

      {/* =========================================================================
          LUXURY ORNATE FLORAL GOLD RSVP POPUP MODAL (PORTALED TO BODY)
          ========================================================================= */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 pt-14 pb-8 sm:p-6 sm:pt-16 sm:pb-10 overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="rsvp-popup-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  style={{ backgroundColor: '#FFFDF9' }}
                  className="relative w-full max-w-[460px] sm:max-w-[500px] my-auto bg-[#FFFDF9] rounded-none shadow-[0_24px_70px_rgba(20,5,8,0.45)] border border-[#D8B17C]/80 p-6 xs:p-7 sm:p-9"
                >
                  {/* Inner gold frame border */}
                  <div className="absolute inset-2.5 sm:inset-3.5 border border-[#D8B17C]/60 pointer-events-none" />

                  {/* Close Button on Top Right - OUT OF THE CARD */}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="absolute -top-11 right-0 sm:-top-12 z-40 w-8 h-8 sm:w-9 sm:h-9 rounded-none bg-[#FAF5EE] hover:bg-[#681E2F] text-[#5C2B35] hover:text-white border border-[#D8B17C] flex items-center justify-center transition-all cursor-pointer shadow-md"
                    aria-label="Close RSVP popup"
                  >
                    <X className="w-4 h-4 stroke-[2]" />
                  </button>

                  {/* Header */}
                  <div className="w-full flex flex-col items-center text-center relative z-10">
                    {/* RSVP Title - increased font size */}
                    <h3
                      id="rsvp-popup-title"
                      className="font-editorial text-3xl sm:text-[34px] md:text-4xl text-[#631B29] font-normal tracking-wide text-center leading-none"
                    >
                      RSVP
                    </h3>

                    {/* Subtitle - increased font size & bold luxury tracking */}
                    <p className="text-xs sm:text-[13px] font-sans font-semibold tracking-[0.24em] text-[#553036] text-center uppercase mt-1.5">
                      WE WOULD LOVE TO HEAR FROM YOU
                    </p>
                  </div>

                  {/* SUCCESS VIEW */}
                  {submittedData ? (
                    <div className="w-full my-auto py-6 sm:py-8 flex flex-col items-center text-center relative z-10">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-none bg-[#6F2335]/10 border border-[#6F2335] flex items-center justify-center mb-3 text-[#6F2335]">
                        <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <h4 className="font-editorial text-2xl sm:text-3xl font-normal text-[#240B11] leading-tight">
                        {submittedData.attendance === 'attending'
                          ? 'We Look Forward to Celebrating With You!'
                          : 'Thank You For Letting Us Know'}
                      </h4>
                      <p className="mt-2 text-sm text-[#6B4F55] font-sans font-light max-w-sm leading-relaxed">
                        {submittedData.attendance === 'attending'
                          ? `Thank you, ${submittedData.fullName}. Your attendance has been confirmed for ${submittedData.guestCount} guest(s).`
                          : `Thank you, ${submittedData.fullName}. You will be dearly missed on our special day.`}
                      </p>

                      {submittedData.attendance === 'attending' && submittedData.dietary && submittedData.dietary !== 'No Restrictions' && (
                        <div className="mt-3 px-4 py-2 bg-[#FAF5EE] border border-[#D8B17C]/60 rounded-none text-sm text-[#553F44]">
                          <strong>Dietary:</strong> {submittedData.dietary}
                        </div>
                      )}

                      {submittedData.message && (
                        <div className="mt-2.5 px-4 py-2 bg-[#FAF5EE] border border-[#D8B17C]/60 rounded-none text-sm text-[#553F44] italic max-w-xs">
                          "{submittedData.message}"
                        </div>
                      )}

                      <div className="mt-6 flex items-center gap-3 w-full max-w-[260px]">
                        <button
                          type="button"
                          onClick={() => setSubmittedData(null)}
                          className="w-1/2 py-2.5 px-3 text-xs sm:text-[13px] uppercase tracking-wider font-sans font-medium text-[#6F2335] border border-[#6F2335]/40 hover:bg-[#6F2335]/5 rounded-none transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsModalOpen(false)}
                          style={{ backgroundColor: '#681E2F' }}
                          className="w-1/2 py-2.5 px-3 bg-[#681E2F] hover:bg-[#521523] text-[#FAF5EE] text-xs sm:text-[13px] uppercase tracking-wider font-sans font-medium rounded-none transition-colors cursor-pointer shadow-xs border border-[#D8B17C]"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* FORM VIEW */
                    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-4 sm:gap-4.5 mt-5 relative z-10" noValidate>
                      {/* 1. Name */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <User className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label htmlFor="fullName" className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Full Name
                          </label>
                        </div>
                        <div className="relative">
                          <input
                            id="fullName"
                            type="text"
                            placeholder="Enter your full name"
                            {...register('fullName', {
                              required: 'Please enter your name',
                              minLength: { value: 2, message: 'Name must be at least 2 characters' },
                            })}
                            style={{ backgroundColor: '#FAF6F1' }}
                            className="w-full bg-[#FAF6F1] hover:bg-white border border-[#DFC8BE] hover:border-[#631B29]/60 focus:border-[#631B29] focus:ring-1 focus:ring-[#631B29]/25 focus:bg-white text-sm sm:text-base text-[#2F181C] placeholder-[#A88E88] py-3 px-4 rounded-none outline-none transition-all shadow-xs font-serif"
                          />
                        </div>
                        {errors.fullName && (
                          <p className="text-xs text-[#9E2A2B] mt-1.5 font-sans">{errors.fullName.message}</p>
                        )}
                      </div>

                      {/* 2. Attendance */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-[#631B29] shrink-0" />
                          <span className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Attendance
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:gap-3">
                          {/* Will Attend */}
                          <label
                            className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-3 rounded-none border cursor-pointer select-none transition-all ${
                              attendanceValue === 'attending'
                                ? 'bg-[#F2DDD7] border-[#8C4656] text-[#4A1E27] shadow-xs'
                                : 'bg-[#FAF6F1] border-[#DFC8BE] text-[#5C3840] hover:border-[#631B29]/60'
                            }`}
                          >
                            <input
                              type="radio"
                              value="attending"
                              {...register('attendance', { required: 'Please select attendance' })}
                              className="sr-only"
                            />
                            <div
                              className={`w-3.5 h-3.5 rounded-none border flex items-center justify-center shrink-0 ${
                                attendanceValue === 'attending' ? 'border-[#631B29] bg-transparent' : 'border-[#A88E88]'
                              }`}
                            >
                              {attendanceValue === 'attending' && (
                                <div className="w-2 h-2 rounded-none bg-[#631B29]" />
                              )}
                            </div>
                            <span className="text-xs sm:text-[13px] font-serif font-medium truncate">
                              Will Attend
                            </span>
                          </label>

                          {/* Will Not Attend */}
                          <label
                            className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-3 rounded-none border cursor-pointer select-none transition-all ${
                              attendanceValue === 'declining'
                                ? 'bg-[#F2DDD7] border-[#8C4656] text-[#4A1E27] shadow-xs'
                                : 'bg-[#FAF6F1] border-[#DFC8BE] text-[#5C3840] hover:border-[#631B29]/60'
                            }`}
                          >
                            <input
                              type="radio"
                              value="declining"
                              {...register('attendance', { required: 'Please select attendance' })}
                              className="sr-only"
                            />
                            <div
                              className={`w-3.5 h-3.5 rounded-none border flex items-center justify-center shrink-0 ${
                                attendanceValue === 'declining' ? 'border-[#631B29] bg-transparent' : 'border-[#A88E88]'
                              }`}
                            >
                              {attendanceValue === 'declining' && (
                                <div className="w-2 h-2 rounded-none bg-[#631B29]" />
                              )}
                            </div>
                            <span className="text-xs sm:text-[13px] font-serif font-medium truncate">
                              Will Not Attend
                            </span>
                          </label>
                        </div>
                      </div>

                      {/* 3. Number of Attendees - Stepper with + and - */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Number of Attendees
                          </label>
                        </div>
                        <div
                          style={{ backgroundColor: '#FAF6F1' }}
                          className="flex items-center justify-between w-full border border-[#DFC8BE] hover:border-[#631B29]/60 transition-colors shadow-xs"
                        >
                          {/* Minus Button */}
                          <button
                            type="button"
                            onClick={() => setValue('guestCount', Math.max(1, Number(guestCountValue) - 1), { shouldValidate: true })}
                            disabled={Number(guestCountValue) <= 1}
                            className="w-11 sm:w-12 h-11 flex items-center justify-center bg-[#FAF5EE] hover:bg-[#681E2F] text-[#5C2B35] hover:text-white disabled:opacity-35 disabled:hover:bg-[#FAF5EE] disabled:hover:text-[#5C2B35] disabled:cursor-not-allowed transition-colors cursor-pointer border-r border-[#DFC8BE] select-none"
                            aria-label="Decrease attendees"
                          >
                            <Minus className="w-4 h-4 stroke-[2]" />
                          </button>

                          {/* Number Display */}
                          <div className="flex-1 flex items-center justify-center py-2 px-2 select-none">
                            <span
                              style={{
                                fontVariantNumeric: 'lining-nums proportional-nums',
                                fontFeatureSettings: '"lnum" 1, "pnum" 1',
                              }}
                              className="text-sm sm:text-base font-serif font-medium text-[#2F181C]"
                            >
                              {guestCountValue} {Number(guestCountValue) === 1 ? 'Attendee' : 'Attendees'}
                            </span>
                          </div>

                          {/* Plus Button */}
                          <button
                            type="button"
                            onClick={() => setValue('guestCount', Math.min(rsvpOptions.maxGuests || 4, Number(guestCountValue) + 1), { shouldValidate: true })}
                            disabled={Number(guestCountValue) >= (rsvpOptions.maxGuests || 4)}
                            className="w-11 sm:w-12 h-11 flex items-center justify-center bg-[#FAF5EE] hover:bg-[#681E2F] text-[#5C2B35] hover:text-white disabled:opacity-35 disabled:hover:bg-[#FAF5EE] disabled:hover:text-[#5C2B35] disabled:cursor-not-allowed transition-colors cursor-pointer border-l border-[#DFC8BE] select-none"
                            aria-label="Increase attendees"
                          >
                            <Plus className="w-4 h-4 stroke-[2]" />
                          </button>
                        </div>
                      </div>

                      {/* 4. Dietary Preferences - OPENS UPWARDS */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <UtensilsCrossed className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Dietary Preferences
                          </label>
                        </div>
                        <LuxurySelect
                          id="dietary"
                          value={dietaryValue}
                          onChange={(val) => setValue('dietary', String(val), { shouldValidate: true })}
                          placeholder="Select dietary preference"
                          openDirection="up"
                          sharpCorners={true}
                          textSize="base"
                          options={rsvpOptions.dietaryOptions}
                        />
                      </div>

                      {/* Submission Error Banner */}
                      {submissionError && (
                        <div
                          role="alert"
                          className="p-3 bg-[#6F2335]/10 border border-[#6F2335] text-sm text-[#6F2335] flex items-center gap-2 rounded-none"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{submissionError}</span>
                        </div>
                      )}

                      {/* 5. Submit Button with Two Borders & Sharp Corners */}
                      <div className="pt-2 flex flex-col items-center">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          style={{ backgroundColor: '#681E2F' }}
                          className="relative w-full max-w-[280px] sm:max-w-[300px] py-3.5 sm:py-4 px-6 rounded-none bg-[#681E2F] hover:bg-[#521523] text-white border-2 border-[#D8B17C] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-98 group disabled:opacity-75 shadow-[0_4px_16px_rgba(104,30,47,0.35)] hover:shadow-[0_6px_22px_rgba(104,30,47,0.5)] whitespace-nowrap"
                        >
                          {/* Inner second border */}
                          <span className="absolute inset-[3px] border border-[#D8B17C]/80 pointer-events-none" />

                          {isSubmitting ? (
                            <div className="flex items-center gap-2 relative z-10 whitespace-nowrap">
                              <Loader2 className="w-4 h-4 animate-spin text-[#D8B17C] shrink-0" />
                              <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
                                SUBMITTING...
                              </span>
                            </div>
                          ) : (
                            <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.24em] uppercase text-white flex items-center gap-2 relative z-10 whitespace-nowrap">
                              SUBMIT RSVP
                              <ArrowRight className="w-4 h-4 text-[#D8B17C] shrink-0 group-hover:translate-x-1.5 transition-transform" />
                            </span>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default RSVPSection;
