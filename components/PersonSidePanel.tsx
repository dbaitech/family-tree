import styles from "./PersonSidePanel.module.css";
import type { BalkanNode } from "@/types/types";

interface PersonSidePanelProps {
  person: BalkanNode | null;
  onClose: () => void;
}

interface FieldProps {
  label: string;
  value?: string | null;
}

function Field({ label, value }: FieldProps) {
  if (!value) return null;

  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
    </div>
  );
}

export default function PersonSidePanel({
  person,
  onClose,
}: PersonSidePanelProps) {
  if (!person) return null;

  return (
    <div className={styles.panel}>
      <header className={styles.header}>
        <button onClick={onClose} className={styles.backButton}>
          ←
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>{person.name.charAt(0)}</div>

          <h1 className={styles.name}>
            {person.name}

            {person.nickname && (
              <p className={styles.subtitle}>{(person.nickname)}</p>
            )}
          </h1>

          {person.maiden_name && (
            <p className={styles.subtitle}>née {person.maiden_name}</p>
          )}
        </div>
      </header>

      <main className={styles.content}>
        <section>
          <h2 className={styles.sectionTitle}>Dates</h2>

          <div className={styles.grid}>
            {person.birth_date && 
            (<Field label="Birth Date" value={person.birth_date} />)}
            
            {person.birth_year && 
            (<Field label="Birth Year" value={person.birth_year} />)}

            {person.birth_location && 
            (<Field label="Birth Location" value={person.birth_location} />)}
            
            {!person.is_living && (
              <>
                {person.death_date && 
                (<Field label="Death Date" value={person.death_date} />)}

                {person.death_year && 
                (<Field label="Death Year" value={person.death_year} />)}
                
                {person.death_location &&
                (<Field label="Death Location" value={person.death_location} />)}
              </>
            )}
          </div>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Biography</h2>

          <div className={styles.grid}>
            {person.profession && 
            (<Field label="Profession" value={person.profession} />)}
            
            {person.studies && 
            (<Field label="Studies" value={person.studies} />)}

            {person.bio && 
            (<Field label="Bio" value={person.bio} />)}
          </div>
        </section>
      </main>
    </div>
  );
}
