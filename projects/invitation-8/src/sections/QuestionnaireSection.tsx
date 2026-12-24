import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  X,
  User,
  Music,
  Car,
  Heart,
  ChevronDown,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionHeading } from '../components/SectionHeading';
import { LuxurySelect } from '../components/LuxurySelect';

interface QuestionnaireFormData {
  guestIdentifier: string;
  danceSong?: string;
  shuttleNeed: string;
  warmWishes?: string;
}

export const QuestionnaireSection: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<QuestionnaireFormData | null>(null);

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
  } = useForm<QuestionnaireFormData>({
    defaultValues: {
      guestIdentifier: '',
      danceSong: '',
      shuttleNeed: 'No, I have my own transport',
      warmWishes: '',
    },
  });

  const shuttleNeedValue = watch('shuttleNeed');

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

  const onSubmit: SubmitHandler<QuestionnaireFormData> = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmittedData(data);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#6F2335', '#B86670', '#D8B17C', '#F4E7DF'],
      });
    } catch {
      // Handle error gracefully
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="questionnaire"
      className="relative z-20 w-full pt-3 sm:pt-4 pb-6 bg-[#F4E7DF] text-[#321D20]"
      aria-label="Guest Questionnaire"
    >
      {/* Background stationery texture contained in clipped layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/invitation-8/assets/blush-watercolor-stationery-background.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
          }}
        />

        <div className="absolute inset-0 bg-[#fffaf5]/15" />
      </div>

      <div className="relative z-20 max-w-xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        {/* Section Heading */}
        <SectionHeading
          title="Questionnaire"
          variant="light"
          withDivider={false}
        />

        {/* Introduction */}
        <p className="mt-2 text-xs sm:text-sm text-[#80665C] font-sans font-light leading-relaxed max-w-md">
          Help us make this day even more special by sharing a few additional preferences and song requests.
        </p>

        {/* Open Modal Trigger Button overlapping into Footer */}
        <div className="relative z-30 mt-7 -mb-[27px] sm:-mb-[31px] flex justify-center w-full px-4">
          <motion.button
            type="button"
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-3 py-3.5 sm:py-4 px-8 sm:px-10 rounded-[4px] bg-[#FFFDF9] hover:bg-[#681E2F] text-[#4A1E27] hover:text-[#FAF5EE] border border-[#6F2335] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-sans font-medium transition-all duration-300 shadow-[0_4px_16px_rgba(111,35,53,0.1)] hover:shadow-[0_8px_24px_rgba(104,30,47,0.25)] cursor-pointer group whitespace-nowrap"
          >
            <span className="whitespace-nowrap">
              {submittedData ? 'VIEW / EDIT QUESTIONNAIRE' : 'FILL OUT QUESTIONNAIRE'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6F2335] group-hover:text-[#FAF5EE] group-hover:translate-x-1.5 transition-all duration-300 shrink-0" />
          </motion.button>
        </div>
      </div>

      {/* =========================================================================
          LUXURY ORNATE FLORAL GOLD QUESTIONNAIRE POPUP MODAL (PORTALED TO BODY)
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
                aria-labelledby="questionnaire-popup-title"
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
                    aria-label="Close Questionnaire popup"
                  >
                    <X className="w-4 h-4 stroke-[2]" />
                  </button>

                  {/* Header */}
                  <div className="w-full flex flex-col items-center text-center relative z-10">
                    {/* Title - increased font size */}
                    <h3
                      id="questionnaire-popup-title"
                      className="font-editorial text-3xl sm:text-[34px] md:text-4xl text-[#631B29] font-normal tracking-wide text-center leading-none"
                    >
                      Questionnaire
                    </h3>

                    {/* Subtitle - increased font size & bold luxury tracking */}
                    <p className="text-xs sm:text-[13px] font-sans font-semibold tracking-[0.24em] text-[#553036] text-center uppercase mt-1.5">
                      HELP US PLAN THE CELEBRATION
                    </p>
                  </div>

                  {/* SUCCESS VIEW */}
                  {submittedData ? (
                    <div className="w-full my-auto py-6 sm:py-8 flex flex-col items-center text-center relative z-10">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-none bg-[#6F2335]/10 border border-[#6F2335] flex items-center justify-center mb-3 text-[#6F2335]">
                        <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <h4 className="font-editorial text-2xl sm:text-3xl font-normal text-[#240B11] leading-tight">
                        Thank You So Much!
                      </h4>
                      <p className="mt-2 text-sm text-[#6B4F55] font-sans font-light max-w-sm leading-relaxed">
                        Thank you, {submittedData.guestIdentifier}. Your song suggestions and preferences have been warmly noted!
                      </p>

                      {submittedData.danceSong && (
                        <div className="mt-3 px-4 py-2 bg-[#FAF5EE] border border-[#D8B17C]/60 rounded-none text-sm text-[#553F44]">
                          <strong>Dance Floor Song:</strong> {submittedData.danceSong}
                        </div>
                      )}

                      <div className="mt-2 px-4 py-2 bg-[#FAF5EE] border border-[#D8B17C]/60 rounded-none text-sm text-[#553F44]">
                        <strong>Transport:</strong> {submittedData.shuttleNeed}
                      </div>

                      {submittedData.warmWishes && (
                        <div className="mt-2.5 px-4 py-2 bg-[#FAF5EE] border border-[#D8B17C]/60 rounded-none text-sm text-[#553F44] italic max-w-xs">
                          "{submittedData.warmWishes}"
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
                      {/* 1. Your Name */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <User className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label htmlFor="guestIdentifier" className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Your Name
                          </label>
                        </div>
                        <div className="relative">
                          <input
                            id="guestIdentifier"
                            type="text"
                            placeholder="Enter your name"
                            {...register('guestIdentifier', {
                              required: 'Please tell us your name',
                              minLength: { value: 2, message: 'Name must be at least 2 characters' },
                            })}
                            style={{ backgroundColor: '#FAF6F1' }}
                            className="w-full bg-[#FAF6F1] hover:bg-white border border-[#DFC8BE] hover:border-[#631B29]/60 focus:border-[#631B29] focus:ring-1 focus:ring-[#631B29]/25 focus:bg-white text-sm sm:text-base text-[#2F181C] placeholder-[#A88E88] py-3 px-4 rounded-none outline-none transition-all shadow-xs font-serif"
                          />
                        </div>
                        {errors.guestIdentifier && (
                          <p className="text-xs text-[#9E2A2B] mt-1.5 font-sans">{errors.guestIdentifier.message}</p>
                        )}
                      </div>

                      {/* 2. Dance Song */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Music className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label htmlFor="danceSong" className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Dance Floor Song
                          </label>
                        </div>
                        <div className="relative">
                          <input
                            id="danceSong"
                            type="text"
                            placeholder="Song Title & Artist"
                            {...register('danceSong')}
                            style={{ backgroundColor: '#FAF6F1' }}
                            className="w-full bg-[#FAF6F1] hover:bg-white border border-[#DFC8BE] hover:border-[#631B29]/60 focus:border-[#631B29] focus:ring-1 focus:ring-[#631B29]/25 focus:bg-white text-sm sm:text-base text-[#2F181C] placeholder-[#A88E88] py-3 px-4 rounded-none outline-none transition-all shadow-xs font-serif"
                          />
                        </div>
                      </div>

                      {/* 3. Shuttle Need - OPENS UPWARDS */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Car className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Shuttle Transport
                          </label>
                        </div>
                        <LuxurySelect
                          id="shuttleNeed"
                          value={shuttleNeedValue}
                          onChange={(val) => setValue('shuttleNeed', String(val), { shouldValidate: true })}
                          openDirection="up"
                          sharpCorners={true}
                          textSize="base"
                          options={[
                            { label: 'No, I have my own transport', value: 'No, I have my own transport' },
                            {
                              label: 'Yes, for Ceremony arrival & departure',
                              value: 'Yes, for Ceremony arrival & late departure',
                            },
                            { label: 'Undecided yet', value: 'Undecided yet' },
                          ]}
                        />
                      </div>

                      {/* 4. Warm Wishes */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Heart className="w-4 h-4 text-[#631B29] shrink-0" />
                          <label htmlFor="warmWishes" className="text-sm sm:text-base font-serif text-[#2B1318] font-semibold tracking-wide">
                            Warm Wishes &amp; Advice
                          </label>
                        </div>
                        <textarea
                          id="warmWishes"
                          rows={3}
                          placeholder="Share a sweet memory or advice for Arjun & Kiara..."
                          {...register('warmWishes')}
                          style={{ backgroundColor: '#FAF6F1' }}
                          className="w-full bg-[#FAF6F1] hover:bg-white border border-[#DFC8BE] hover:border-[#631B29]/60 focus:border-[#631B29] focus:ring-1 focus:ring-[#631B29]/25 focus:bg-white text-sm sm:text-base text-[#2F181C] placeholder-[#A88E88] p-3.5 sm:p-4 rounded-none outline-none transition-all shadow-xs resize-none font-serif"
                        />
                      </div>

                      {/* 5. Submit Button with Two Borders & Sharp Corners */}
                      <div className="pt-2 flex flex-col items-center">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          style={{ backgroundColor: '#681E2F' }}
                          className="relative w-full max-w-[320px] sm:max-w-[350px] py-3.5 sm:py-4 px-4 sm:px-6 rounded-none bg-[#681E2F] hover:bg-[#521523] text-white border-2 border-[#D8B17C] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-98 group disabled:opacity-75 shadow-[0_4px_16px_rgba(104,30,47,0.35)] hover:shadow-[0_6px_22px_rgba(104,30,47,0.5)] whitespace-nowrap"
                        >
                          {/* Inner second border */}
                          <span className="absolute inset-[3px] border border-[#D8B17C]/80 pointer-events-none" />

                          {isSubmitting ? (
                            <div className="flex items-center gap-2 relative z-10 whitespace-nowrap">
                              <Loader2 className="w-4 h-4 animate-spin text-[#D8B17C] shrink-0" />
                              <span className="font-sans text-[11px] min-[360px]:text-xs sm:text-[13px] font-semibold tracking-[0.16em] sm:tracking-[0.20em] uppercase whitespace-nowrap">
                                SAVING ANSWERS...
                              </span>
                            </div>
                          ) : (
                            <span className="font-sans text-[11px] min-[360px]:text-xs sm:text-[13px] font-semibold tracking-[0.16em] sm:tracking-[0.20em] uppercase text-white flex items-center gap-2 relative z-10 whitespace-nowrap">
                              SUBMIT QUESTIONNAIRE
                              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D8B17C] shrink-0 group-hover:translate-x-1.5 transition-transform" />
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

export default QuestionnaireSection;
