import { addMonths, endOfQuarter, format, startOfMonth } from "date-fns";

/**
 * Compliance-deadlines voor Belgische dossiers.
 * Volledig uitgewerkt in milestone 9.
 */

export type ComplianceDeadlineType =
  | "btw_aangifte"
  | "jaarrekening_neerlegging"
  | "venb_aangifte"
  | "ubo_update"
  | "voorafbetaling";

export type GegenereerdeDeadline = {
  type: ComplianceDeadlineType;
  vervaldatum: Date;
  periode?: string;
};

/** Btw kwartaalaangifte: 20e van de maand na het kwartaal. */
export function btwKwartaalDeadline(jaar: number, kwartaal: 1 | 2 | 3 | 4): Date {
  const eindeKwartaal = endOfQuarter(new Date(jaar, (kwartaal - 1) * 3, 1));
  const volgendeMaand = startOfMonth(addMonths(eindeKwartaal, 1));
  return new Date(
    volgendeMaand.getFullYear(),
    volgendeMaand.getMonth(),
    20,
  );
}

/** Btw maandaangifte: 20e van de volgende maand. */
export function btwMaandDeadline(jaar: number, maand: number): Date {
  return new Date(jaar, maand, 20);
}

export function periodeKwartaal(jaar: number, kwartaal: number): string {
  return `${jaar}-Q${kwartaal}`;
}

export function periodeMaand(date: Date): string {
  return format(date, "yyyy-MM");
}

/** Voorafbetalingen vennootschap: VA1 10/04, VA2 10/07, VA3 10/10, VA4 20/12. */
export function voorafbetalingDatums(jaar: number): Date[] {
  return [
    new Date(jaar, 3, 10),
    new Date(jaar, 6, 10),
    new Date(jaar, 9, 10),
    new Date(jaar, 11, 20),
  ];
}

/** Jaarrekening neerlegging: 7 maanden na boekjaareinde. */
export function jaarrekeningDeadline(boekjaarEinde: Date): Date {
  return addMonths(boekjaarEinde, 7);
}

/** VenB-aangifte: ~6 maanden na boekjaareinde via Biztax. */
export function venBDeadline(boekjaarEinde: Date): Date {
  return addMonths(boekjaarEinde, 6);
}
