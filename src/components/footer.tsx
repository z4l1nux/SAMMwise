import { useTranslations } from 'next-intl';

const Footer = () => {
    const t = useTranslations('footer');

    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#0f111a]/80 backdrop-blur-md py-12 mt-20 text-center">
            <div className="flex flex-col items-center justify-center space-y-6">
                <div className="space-y-2">
                    <p className="text-slate-400 text-sm font-medium">
                        {t('copyright')}
                    </p>
                    <p className="text-slate-500 text-xs">
                        {t('modelAttribution')}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
