import React from 'react';
import { useRouter } from 'next/router';
import styles from '../../src/styles/pageNoLongerExists.module.css';

const PageNoLongerExists: React.FC = () => {
  const router = useRouter();

  const rawProjectName = router.query.projectName;

  const displayProjectName = typeof rawProjectName === 'string' && rawProjectName
    ? rawProjectName.replace(/[-_]/g, ' ')
    : 'This Project';

  const handleRewind = () => {
    router.back();
  };

  return (
    <div className={styles.container}>
      <div className={styles.gridOverlay} />
      <div className={styles.contentWrapper}>
        <h1 className={styles.errorCode}>404</h1>

        <h2 className={styles.heading}>
          {displayProjectName} No Longer Exists
        </h2>

        <p className={styles.message}>
          Apologies but it looks like the owners have taken down the
          original website for {displayProjectName}.
        </p>

        <button onClick={handleRewind} className={styles.returnLink}>
          Initiate Rewind
        </button>
      </div>
    </div>
  );
};

export default PageNoLongerExists;
