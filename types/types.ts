export interface Person {
  person_id: number;
  first_name: string;
  middle_name: string | null;
  last_name: string | null;
  maiden_name: string | null;
  nickname: string | null;
  gender: "Male" | "Female" | "Unknown";
  birth_date: string | null;
  birth_location: string | null;
  is_living: boolean | null;
  death_date: string | null;
  death_location: string | null;
  bio: string | null;
}

export interface Family {
  family_id: number;
  partner_1_id: number;
  partner_2_id: number | null;
  marriage_date: string | null;
  marriage_location: string | null;
  divorce_date: string | null;
}

export interface ChildRelationship {
  relationship_id: number;
  family_id: number;
  child_id: number;
  lineage_type: string;
}

export interface BalkanNode {
  id: number;
  fid: number | null;
  mid: number | null;
  pids: number[] | null;
  name: string;
  nickname: string | null;
  maiden_name: string | null;
  gender: string | null;
  birth_date: string | null;
  birth_year: string | null;
  birth_location: string | null;
  is_living: boolean | null;
  death_date: string | null;
  death_year: string | null;
  death_location: string | null;
  profession: string | null;
  studies: string | null;
  branch: string | null;
  bio: string | null;
}

export interface PersonSidePanelProps {
  person: BalkanNode | null;
}
