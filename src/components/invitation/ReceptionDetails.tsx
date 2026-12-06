"use client";

import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { ANIMATION_VARIANTS } from "@/lib/constants";
import SectionWrapper from "@/components/layout/SectionWrapper";
import Diya from "@/components/decorations/Diya";
import type { InvitationData } from "@/types/invitation";

interface ReceptionDetailsProps {
  data: Pick<InvitationData, "reception">;
}

export default function ReceptionDetails({ data }: ReceptionDetailsProps) {
  const { reception } = data;

  return (
    <SectionWrapper id="reception" className="bg-sand/20 text-center">
      <motion.div
        variants={ANIMATION_VARIANTS.staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col items-center gap-8"
      >
        <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="flex gap-4">
          <Diya size={40} />
          <Diya size={40} />
          <Diya size={40} />
        </motion.div>

        <motion.h2
          variants={ANIMATION_VARIANTS.fadeUp}
          className="font-heading text-3xl text-plum sm:text-4xl"
        >
          Reception
        </motion.h2>

        <motion.div
          variants={ANIMATION_VARIANTS.staggerContainer}
          className="flex flex-col items-center gap-4 sm:flex-row sm:gap-12"
        >
          <motion.div
            variants={ANIMATION_VARIANTS.fadeUp}
            className="flex flex-col items-center gap-2"
          >
            <Calendar size={20} className="text-antique-gold" aria-hidden="true" />
            <p className="font-body text-xs tracking-widest uppercase text-olive">
              Date
            </p>
            <p className="font-heading text-xl text-plum">
              {reception.day}, 30 January 2027
            </p>
          </motion.div>

          <motion.div
            variants={ANIMATION_VARIANTS.fadeUp}
            className="flex flex-col items-center gap-2"
          >
            <Clock size={20} className="text-antique-gold" aria-hidden="true" />
            <p className="font-body text-xs tracking-widest uppercase text-olive">
              Time
            </p>
            <p className="font-heading text-xl text-plum">{reception.time}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
