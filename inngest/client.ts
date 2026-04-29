import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "creadmin-hub",
  eventKey: process.env.INNGEST_EVENT_KEY,
});
