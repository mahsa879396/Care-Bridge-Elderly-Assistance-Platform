// 404 page shown when no route matches
import { useLanguage } from '../i18n/LanguageContext';

function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="page">
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.text')}</p>
    </div>
  );
}

export default NotFound;
