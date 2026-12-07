// Alt text is factual. Keep each provider's photos with that provider only.
// TODO(client): confirm publication consent for every identifiable patient and staff member
// (artemis examination photo, kapoor treatment-room photos, reception staff).
import artemisReception from "../../public/images/artemis/artemis-reception.webp";
import artemisExam from "../../public/images/artemis/artemis-dental-examination.webp";
import artemisTeamDesk from "../../public/images/artemis/artemis-team-desk.webp";
import artemisTeamChair from "../../public/images/artemis/artemis-team-chair.webp";
import artemisTwo from "../../public/images/artemis/artemis-two-doctors.webp";
import artemisRoom from "../../public/images/artemis/artemis-dentist-treatment-room.webp";
import anjana from "../../public/images/artemis/dr-anjana-satyajit.webp";
import kapoorCorridor from "../../public/images/kapoor/kapoor-corridor.webp";
import kapoorDesk from "../../public/images/kapoor/kapoor-consultation-desk.webp";
import kapoorConsult from "../../public/images/kapoor/kapoor-consultation-room.webp";
import kapoorCerts from "../../public/images/kapoor/kapoor-certificate-wall.webp";
import kapoorRoom1 from "../../public/images/kapoor/kapoor-treatment-room-1.webp";
import kapoorRoom2 from "../../public/images/kapoor/kapoor-treatment-room-2.webp";
import kapoorRoom3 from "../../public/images/kapoor/kapoor-treatment-room-3.webp";
import kapoorRoom4 from "../../public/images/kapoor/kapoor-treatment-room-4.webp";

export const media = {
  artemisReception: { src: artemisReception, alt: "Reception desk at Artemis Hospitals, Gurugram" },
  artemisExam: { src: artemisExam, alt: "Dental examination in a treatment room at Artemis Hospitals" },
  artemisTeamDesk: { src: artemisTeamDesk, alt: "Two clinicians in the dental department at Artemis Hospitals" },
  artemisTeamChair: { src: artemisTeamChair, alt: "Two clinicians beside a desk and dental chair at Artemis Hospitals" },
  artemisTwo: { src: artemisTwo, alt: "Two clinicians behind a dental chair at Artemis Hospitals" },
  artemisRoom: { src: artemisRoom, alt: "Clinician standing in the Artemis dental department" },
  anjana: { src: anjana, alt: "Portrait of Dr. Anjana Satyajit" },
  kapoorCorridor: { src: kapoorCorridor, alt: "Corridor with glass partitions and waiting seats at Kapoor Dental Clinic" },
  kapoorDesk: { src: kapoorDesk, alt: "Dr Rashi Kapoor seated at the consultation desk, Kapoor Dental Clinic" },
  kapoorConsult: { src: kapoorConsult, alt: "Dr Rashi Kapoor in the consultation room at Kapoor Dental Clinic" },
  kapoorCerts: { src: kapoorCerts, alt: "Wall of framed certificates at Kapoor Dental Clinic" },
  kapoorRoom1: { src: kapoorRoom1, alt: "Dental treatment room with chair and equipment at Kapoor Dental Clinic" },
  kapoorRoom2: { src: kapoorRoom2, alt: "Treatment area with clinic signage at Kapoor Dental Clinic" },
  kapoorRoom3: { src: kapoorRoom3, alt: "Wide view of the treatment area at Kapoor Dental Clinic" },
  kapoorRoom4: { src: kapoorRoom4, alt: "Treatment in progress in a treatment room at Kapoor Dental Clinic" },
} as const;

export type MediaId = keyof typeof media;
