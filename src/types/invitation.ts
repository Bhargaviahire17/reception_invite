export interface Person {
  name: string;
  parents: {
    mother: string;
    father: string;
  };
}

export interface ReceptionEvent {
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
}

export interface InvitationData {
  groom: Person;
  bride: Person;
  reception: ReceptionEvent;
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
}
