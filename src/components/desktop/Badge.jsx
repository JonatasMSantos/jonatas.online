import { useEffect, useState } from 'react';
import Lanyard from '@/components/Lanyard';
import { buildBadge } from '@/lib/badge';
import { useLang } from '@/lib/i18n';

// No celular (toque como ponteiro principal) o crachá segue a inclinação do aparelho.
const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  'DeviceOrientationEvent' in window &&
  (window.matchMedia?.('(pointer: coarse)').matches ?? false);

// A camada do crachá ocupa a tela toda. No celular ela é bem mais alta que
// larga, então tamanho e cordão (proporcionais à altura) ficam menores para o
// crachá manter a mesma escala de antes.
const MOBILE_QUERY = '(max-width: 767px)';
const isMobileLayout = () =>
  typeof window !== 'undefined' && (window.matchMedia?.(MOBILE_QUERY).matches ?? false);

// Crachá que cai ao abrir a página. As artes são geradas no idioma atual.
export default function Badge() {
  const { t } = useLang();
  const [art, setArt] = useState(null);
  const [tilt] = useState(isTouchDevice);
  const [mobile, setMobile] = useState(isMobileLayout);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let alive = true;
    buildBadge(t).then(result => alive && setArt(result));
    return () => {
      alive = false;
    };
  }, [t]);

  return (
    <div className="badge-layer">
      {art && (
        <Lanyard
          frontImage={art.front}
          backImage={art.back}
          strapImage={art.strap}
          finish="glossy"
          metal="silver"
          anchor="center"
          size={mobile ? 0.32 : 0.5}
          strapLength={mobile ? 0.13 : 0.42}
          breeze={0.35}
          tilt={tilt}
        />
      )}
    </div>
  );
}
