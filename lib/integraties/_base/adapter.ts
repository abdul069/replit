/**
 * Generieke interface voor boekhoudpakket-integraties.
 * Elke pakket-adapter (Yuki, Octopus, Horus, ...) implementeert dit contract.
 */

export type GenormaliseerdeRekening = {
  externeId: string;
  nummer: string;
  naam: string;
  type?: string;
};

export type GenormaliseerdeDerde = {
  externeId: string;
  naam: string;
  type: "klant" | "leverancier" | "beide";
  btwNummer?: string;
  ondernemingsnummer?: string;
  email?: string;
};

export type GenormaliseerdeBoekingLijn = {
  rekeningNummer: string;
  derdeExterneId?: string;
  debet: number;
  credit: number;
  btwCode?: string;
  btwBasis?: number;
  omschrijving?: string;
  volgorde: number;
};

export type GenormaliseerdeBoeking = {
  externeId: string;
  journaalCode: string;
  datum: string;
  periode: string;
  boekingsnummer?: string;
  omschrijving?: string;
  documentReferentie?: string;
  totaalBedrag: number;
  lijnen: GenormaliseerdeBoekingLijn[];
};

export type SyncResultaat = {
  rekeningen: number;
  derden: number;
  boekingen: number;
  errors: string[];
};

export interface PakketAdapter {
  test(): Promise<boolean>;
  syncRekeningen(sinds?: Date): Promise<GenormaliseerdeRekening[]>;
  syncDerden(sinds?: Date): Promise<GenormaliseerdeDerde[]>;
  syncBoekingen(sinds?: Date): Promise<GenormaliseerdeBoeking[]>;
}
