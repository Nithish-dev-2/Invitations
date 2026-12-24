import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const WelcomeLetter: React.FC = () => {

  return (
    <section className="relative w-full aspect-[878/1791] select-none overflow-hidden bg-[#FAFBF9]">
      {/* Fully visible background image attached seamlessly to background */}
      <img
        src="/invitation-2/assets/welcome_backdrop.webp"
        alt="Wedding Invitation Background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />

        {/* ================= 1. VERY TOP HEADER (V & D) ================= */}
        {/* Sits well above top flourish divider */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute top-[1.6%] inset-x-0 text-center pointer-events-none"
        >
          <span className="font-cormorant text-[16px] sm:text-[18px] tracking-[0.08em] text-[#635242] font-semibold leading-none drop-shadow-xs">
            V &amp; D
          </span>
        </motion.div>

        {/* ================= 2. MONOGRAM ON THE WAX SEAL ================= */}
        {/* Refined, flowing calligraphy script monogram in Alex Brush */}
        <div className="absolute top-[13.7%] inset-x-0 text-center pointer-events-none">
          <span
            className="font-alex text-[13.5px] sm:text-[14.5px] tracking-wide text-[#75604C] leading-none"
            style={{
              filter: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.7)) drop-shadow(0 -0.5px 0.5px rgba(90, 70, 50, 0.25))',
            }}
          >
            V D
          </span>
        </div>

        {/* ================= 3. SLOT 1: "WITH LOVE, WE INVITE YOU" ================= */}
        {/* Moved slightly up for elegant breathing room above the printed flourish line */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="absolute top-[18.6%] inset-x-6 text-center pointer-events-none"
        >
          <span className="font-cormorant text-[11px] sm:text-[12px] tracking-[0.24em] uppercase text-[#6E5D4E] font-medium leading-none">
            With Love, We Invite You
          </span>
        </motion.div>

        {/* ================= 4. SLOT 2: "Dear family and friends," ================= */}
        {/* Sits centered between Divider 2 (23.8%) and Botanical Sprig Divider (38.0%) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="absolute top-[25.2%] inset-x-6 text-center pointer-events-none flex flex-col items-center justify-center"
        >
          <h2 className="font-alex text-[31px] sm:text-[35px] text-[#1B3245] leading-[1.08] drop-shadow-xs">
            Dear family and
            <br />
            friends,
          </h2>
        </motion.div>

        {/* ================= 5. SLOT 3: WARM INVITATION MESSAGE ================= */}
        {/* Elegantly centered between Botanical Sprig (38.0%) and Divider 4 (75.0%) with larger font */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="absolute top-[44.8%] inset-x-6 sm:inset-x-8 text-center pointer-events-none flex flex-col items-center justify-center"
        >
          <p className="font-cormorant text-[16px] sm:text-[17.5px] text-[#1E3142] leading-[1.56] font-normal max-w-[315px] sm:max-w-[340px] mx-auto text-center">
            We warmly invite you to
            <br />
            celebrate an evening of love,
            <br />
            laughter, and togetherness at our
            <br />
            wedding reception. It would be an
            <br />
            honour and our greatest joy to
            <br />
            have you with us.
          </p>
        </motion.div>

        {/* ================= 6. SLOT 4: "VENU & DHIVYA" & "Together with our families" ================= */}
        {/* Sits cleanly below Divider 4 with slightly larger font and balanced vertical placement */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-[78.4%] inset-x-6 text-center pointer-events-none flex flex-col items-center"
        >
          <h3 className="font-cinzel text-[15.5px] sm:text-[17px] font-bold tracking-[0.22em] text-[#1B3245] uppercase leading-none">
            Venu &amp; Dhivya
          </h3>
          <p className="font-cormorant text-[13px] sm:text-[14px] text-[#556778] font-normal tracking-wide mt-1.5 leading-none">
            Together with our families
          </p>
        </motion.div>


        {/* ================= 8. BOTTOM ENVELOPE BASE (CHEVRON & "A beautiful beginning") ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="absolute top-[92.6%] inset-x-6 text-center pointer-events-none flex flex-col items-center space-y-0.5"
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#7E6E5D] animate-bounce" />
          <span className="font-cormorant text-[11.5px] sm:text-[12.5px] tracking-[0.22em] text-[#7E6E5D] font-medium leading-none">
            A beautiful beginning
          </span>
          <div className="w-7 h-[1px] bg-[#7E6E5D]/35 mt-0.5" />
        </motion.div>
    </section>
  );
};
