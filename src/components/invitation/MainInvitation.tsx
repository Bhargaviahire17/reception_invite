"use client";

import { motion } from "framer-motion";
import { ANIMATION_VARIANTS } from "@/lib/constants";
import SectionWrapper from "@/components/layout/SectionWrapper";
import TraditionalArch from "@/components/decorations/TraditionalArch";
import type { InvitationData } from "@/types/invitation";

interface MainInvitationProps {
  data: Pick<InvitationData, "groom" | "bride">;
}

export default function MainInvitation({ data }: MainInvitationProps) {
  return (
    <SectionWrapper id="invitation" className="bg-sand/30 text-center">
      <motion.div
        variants={ANIMATION_VARIANTS.staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col items-center gap-6"
      >
        <TraditionalArch className="max-w-xs opacity-40" />

        <motion.p
          variants={ANIMATION_VARIANTS.fadeUp}
          className="font-body text-sm leading-relaxed text-taupe max-w-md"
        >
          With the blessings of the Almighty and our elders, we joyfully invite
          you to celebrate the wedding reception of
        </motion.p>

        <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="space-y-1">
          <p className="font-body text-xs tracking-widest uppercase text-olive">
            {data.groom.parents.father} &amp; {data.groom.parents.mother}
          </p>
          <h2 className="font-heading text-3xl text-plum sm:text-4xl">
            {data.groom.name}
          </h2>
        </motion.div>

        <motion.p
          variants={ANIMATION_VARIANTS.fadeUp}
          className="font-script text-4xl text-antique-gold"
        >
          weds
        </motion.p>

        <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="space-y-1">
          <p className="font-body text-xs tracking-widest uppercase text-olive">
            {data.bride.parents.father} &amp; {data.bride.parents.mother}
          </p>
          <h2 className="font-heading text-3xl text-plum sm:text-4xl">
            {data.bride.name}
          </h2>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
