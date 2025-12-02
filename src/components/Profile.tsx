import { useContext } from "react";
import styles from "../styles/components/Profile.module.css";
import { ChallengesContext } from "@/contexts/ChallengesContext";

export function Profile() {
  const { level } = useContext(ChallengesContext);

  return (
    <div className={styles.profileContainer}>
      <img src="https://github.com/lincolndiogo200.png" alt="Lincoln Diogo" />
      <div>
        <strong>Lincoln Diogo</strong>
        <p>Level {level}</p>
      </div>
    </div>
  );
}
