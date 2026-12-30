import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Uso de ESP32 WROOM 32 embarcado',
    Svg: require('@site/static/img/Espressif_Standard_Logo_EN_Vertical.svg').default,
    description: (
      <>
        A placa foi desenhada com um chip ESP32 embarcado de modo a diminuir
        o tamanho e manter a familiaridade da interface.
      </>
    ),
  },
  {
    title: 'Drivers de motor individuais',
    Svg: require('@site/static/img/TexasInstruments-Logo.svg').default,
    description: (
      <>
        A placa usa dois DRV8871 da Texas Instruments para controlar os 
        motores individualmente e com menos pinos em relação à versões
        anteriores.
      </>
    ),
  },
  {
    title: 'Fabricação nacional',
    Svg: require('@site/static/img/Circuibras.svg').default,
    description: (
      <>
        As placas foram fabricadas sob medida com o patrocínio da
        Circuibras, empresa brasileira com mais de quarenta anos de
        história e expertise no mercado.
      </>
    ),
  }
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img"/>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
