/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'Laptops' | 'Smartphones' | 'Audio' | 'Wearables';
  specs: { [key: string]: string };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Zenith Book Ultra',
    price: 199,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate powerhouse for creators. Featuring the X1 architecture, a stunning liquid retina display, and all-day battery life.',
    category: 'Laptops',
    specs: {
      Processor: 'Quantum X1',
      RAM: '32GB Unified Memory',
      Storage: '1TB SSD',
      Display: '14.2" Mini-LED'
    }
  },
  {
    id: '2',
    name: 'Nebula Pro 15',
    price: 119,
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800',
    description: 'Sleek, powerful, and ready for anything. The Nebula Pro redefined mobility.',
    category: 'Smartphones',
    specs: {
      Display: '6.7" OLED 120Hz',
      Camera: '108MP Main, 12MP Ultra-wide',
      Battery: '5000mAh',
      Processor: 'Titan 5G Chip'
    }
  },
  {
    id: '3',
    name: 'SonicWave Studio',
    price: 34,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    description: 'Immersive sound that wraps around you. Active noise cancellation that actually works.',
    category: 'Audio',
    specs: {
      Drivers: '40mm Custom Dynamic',
      Battery: '40 Hours',
      Connectivity: 'Bluetooth 5.3',
      ANC: 'Adaptive AI-Driven'
    }
  },
  {
    id: '4',
    name: 'Aura Watch Series X',
    price: 49,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: 'Advanced health insights. Seamless integration. The future of wearables is here.',
    category: 'Wearables',
    specs: {
      Material: 'Titanium Grade 5',
      Sensors: 'ECG, SpO2, Heart Rate',
      GPS: 'Dual-Band',
      WaterRec: '100m'
    }
  },
  {
    id: '5',
    name: 'Nova Pad Air',
    price: 79,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800',
    description: 'Your digital canvas. Reimagined with more power and a thinner profile.',
    category: 'Laptops',
    specs: {
      Display: '10.9" Liquid Retina',
      Processor: 'M2 Ultra',
      Support: 'Pencil Gen 2',
      Weight: '461g'
    }
  },
  {
    id: '6',
    name: 'Pulse Buds 2',
    price: 19,
    image: 'https://images.unsplash.com/photo-1588423770674-f2855ee82639?auto=format&fit=crop&q=80&w=800',
    description: 'Crystal clear calls. Booming bass. Ergonomic fit for all-day comfort.',
    category: 'Audio',
    specs: {
      Battery: '6hrs (Pods) / 30hrs (Case)',
      Resistance: 'IPX4',
      Transparency: 'Dynamic Mode',
      Charging: 'MagSafe'
    }
  }
];
