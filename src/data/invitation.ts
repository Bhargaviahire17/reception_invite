import type { InvitationData } from "@/types/invitation";

export const invitation: InvitationData = {
  groom: {
    name: "Milind Ganesh Pawar",
    parents: {
      mother: "Smt. Sheetal Pawar",
      father: "Shri. Ganesh Pawar",
    },
  },
  bride: {
    name: "Anuja Pradeep Ahire",
    parents: {
      mother: "Smt. Chaitali Ahire",
      father: "Shri. Pradeep Ahire",
    },
  },
  reception: {
    date: "2027-01-30",
    day: "Saturday",
    time: "6:00 PM onwards",
    venue: "Sanjeevani Banquets",
    address:
      "Narendra Complex Access Road, Narendra Complex, Vaishali Nagar, Dahisar East, Mumbai, Maharashtra 400068",
    mapsUrl:
      "https://maps.google.com/?q=Sanjeevani+Banquets+Dahisar+East+Mumbai",
  },
  meta: {
    title: "Reception Invitation",
    description:
      "Join us to celebrate the wedding reception of Milind Ganesh Pawar and Anuja Pradeep Ahire on 30 January 2027 at Sanjeevani Banquets, Mumbai.",
    ogImage: "/images/og-image.jpg",
  },
};
