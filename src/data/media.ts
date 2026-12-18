// Alt text is factual. Keep each provider's photos with that provider only.
// TODO(client): confirm publication consent for every identifiable patient and staff member
// (reception staff and portraits). Photos showing patients are kept out of public/.
import artemisReception from "../../public/images/artemis/artemis-reception.webp";
import artemisTeamDesk from "../../public/images/artemis/artemis-team-desk.webp";
import artemisTeamChair from "../../public/images/artemis/artemis-team-chair.webp";
import artemisTwo from "../../public/images/artemis/artemis-two-doctors.webp";
import artemisRoom from "../../public/images/artemis/artemis-dentist-treatment-room.webp";
import anjana from "../../public/images/artemis/dr-anjana-satyajit.webp";
import niharika from "../../public/images/artemis/dr-niharika-singh.webp";
import kapoorCorridor from "../../public/images/kapoor/kapoor-corridor.webp";
import kapoorDesk from "../../public/images/kapoor/kapoor-consultation-desk.webp";
import kapoorConsult from "../../public/images/kapoor/kapoor-consultation-room.webp";
import kapoorCerts from "../../public/images/kapoor/kapoor-certificate-wall.webp";
import kapoorReception from "../../public/images/kapoor/kapoor-reception.webp";
import kapoorWaiting from "../../public/images/kapoor/kapoor-waiting-area.webp";
import kapoorDentalArea from "../../public/images/kapoor/kapoor-dental-area.webp";
import kapoorOperatory1 from "../../public/images/kapoor/kapoor-operatory-1.webp";
import kapoorOperatory2 from "../../public/images/kapoor/kapoor-operatory-2.webp";
import kapoorRooms from "../../public/images/kapoor/kapoor-treatment-rooms.webp";
import ankush from "../../public/images/kapoor/dr-ankush-mahajan.webp";
import tanya from "../../public/images/kapoor/dr-tanya-dhawan.webp";
import anu from "../../public/images/kapoor/dr-anu-rathi.webp";
import jitender from "../../public/images/kapoor/dr-jitender-khanna.webp";
import renu from "../../public/images/kapoor/dr-renu-garg.webp";
import kapoorTreatment from "../../public/images/kapoor/kapoor-treatment-in-progress.webp";
import dentalInstruments from "../../public/images/travel/dental-instruments.webp";
import doctorConsultation from "../../public/images/travel/doctor-consultation.webp";
import dentalChair from "../../public/images/travel/dental-chair.webp";
import artemisBuilding from "../../public/images/artemis/artemis-building.webp";

import artemisLobby from "../../public/images/artemis/artemis-lobby.webp";

import kapoorSmileWall from "../../public/images/kapoor/kapoor-smile-wall.webp";

import kapoorOpenClinic from "../../public/images/kapoor/kapoor-open-clinic.webp";
import kapoorChairs from "../../public/images/kapoor/kapoor-chairs-glass.webp";

export const media = {
  kapoorOpenClinic: { src: kapoorOpenClinic, alt: "Open treatment area with dental chair and consultation desk at Kapoor's Safe Hands Dental" },
  kapoorChairs: { src: kapoorChairs, alt: "Two dental chairs separated by a glass screen at Kapoor's Safe Hands Dental" },
  kapoorSmileWall: { src: kapoorSmileWall, alt: "Wall with smile photographs and a patient welcome sign at Kapoor's Safe Hands Dental" },
  artemisLobby: { src: artemisLobby, alt: "Reception lobby at Artemis Hospitals, Gurugram, Delhi NCR" },
  // Patient face blurred in the file itself.
  kapoorTreatment: { src: kapoorTreatment, alt: "Treatment in progress at Kapoor's Safe Hands Dental" },
  // Licensed stock photo (Magnific), not taken at either provider.
  dentalInstruments: { src: dentalInstruments, alt: "Dental instruments and a teeth model on a treatment tray" },
  // Licensed stock photo (Magnific), not staff or a patient of either provider.
  doctorConsultation: { src: doctorConsultation, alt: "A doctor in conversation with a patient across a desk" },
  // Licensed stock photo (Magnific), not either provider's clinic.
  dentalChair: { src: dentalChair, alt: "Dental chair and screens in a treatment room" },
  artemisBuilding: { src: artemisBuilding, alt: "Artemis Hospitals building, Gurugram, Delhi NCR" },
  artemisReception: { src: artemisReception, alt: "Reception desk at Artemis Hospitals, Gurugram, Delhi NCR" },
  artemisTeamDesk: { src: artemisTeamDesk, alt: "Two clinicians in the dental department at Artemis Hospitals" },
  artemisTeamChair: { src: artemisTeamChair, alt: "Two clinicians beside a desk and dental chair at Artemis Hospitals" },
  artemisTwo: { src: artemisTwo, alt: "Two clinicians behind a dental chair at Artemis Hospitals" },
  artemisRoom: { src: artemisRoom, alt: "Clinician standing in the Artemis dental department" },
  anjana: { src: anjana, alt: "Portrait of Dr. Anjana Satyajit" },
  // Cropped from the team photo; the client identified the person.
  niharika: { src: niharika, alt: "Dr. Niharika Singh" },
  kapoorCorridor: { src: kapoorCorridor, alt: "Corridor with glass partitions and waiting seats at Kapoor's Safe Hands Dental" },
  kapoorDesk: { src: kapoorDesk, alt: "Dr Rashi Kapoor seated at the consultation desk, Kapoor's Safe Hands Dental" },
  kapoorConsult: { src: kapoorConsult, alt: "Dr Rashi Kapoor in the consultation room at Kapoor's Safe Hands Dental" },
  kapoorCerts: { src: kapoorCerts, alt: "Wall of framed certificates at Kapoor's Safe Hands Dental" },
  kapoorReception: { src: kapoorReception, alt: "Reception desk with three team members and clinic signage at Kapoor's Safe Hands Dental" },
  kapoorWaiting: { src: kapoorWaiting, alt: "Waiting area with sofas at Kapoor's Safe Hands Dental" },
  kapoorDentalArea: { src: kapoorDentalArea, alt: "Dental area with chairs and glass partitions at Kapoor's Safe Hands Dental" },
  kapoorOperatory1: { src: kapoorOperatory1, alt: "Operatory 1 with dental chair and equipment at Kapoor's Safe Hands Dental" },
  kapoorOperatory2: { src: kapoorOperatory2, alt: "Operatory 2 with dental chair and equipment at Kapoor's Safe Hands Dental" },
  kapoorRooms: { src: kapoorRooms, alt: "Treatment room with dental chair and clinic signage at Kapoor's Safe Hands Dental" },
  ankush: { src: ankush, alt: "Portrait of Dr. Ankush Mahajan" },
  tanya: { src: tanya, alt: "Portrait of Dr. Tanya Dhawan" },
  anu: { src: anu, alt: "Portrait of Dr. Anu Rathi" },
  jitender: { src: jitender, alt: "Portrait of Dr. Jitender Khanna" },
  renu: { src: renu, alt: "Portrait of Dr. Renu Garg" },
} as const;

export type MediaId = keyof typeof media;
