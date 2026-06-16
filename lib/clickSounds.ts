// Click sound system using Web Audio API
// Generates different click sounds for different element types

export type ClickSoundType = 
  | 'button'      // Regular buttons
  | 'link'        // Text links
  | 'nav'         // Navigation items
  | 'card'        // Cards, project items
  | 'filter'      // Filter buttons
  | 'icon'        // Icons
  | 'default';    // Default click

class ClickSoundManager {
  private audioContext: AudioContext | null = null;
  private isEnabled = true;
  private volume = 0.3;

  constructor() {
    if (typeof window !== 'undefined') {
      // Initialize AudioContext on user interaction
      this.initAudioContext();
    }
  }

  private initAudioContext() {
    // AudioContext requires user interaction, so we'll initialize lazily
    if (!this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.warn('Web Audio API not supported');
      }
    }
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  // Generate different click sounds based on type
  play(type: ClickSoundType = 'default') {
    if (!this.isEnabled) return;
    
    // Initialize on first play (requires user interaction)
    if (!this.audioContext) {
      this.initAudioContext();
    }

    if (!this.audioContext) return;

    const now = this.audioContext.currentTime;
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // Different frequencies and patterns for different types
    const sounds: Record<ClickSoundType, { frequency: number; duration: number; type: OscillatorType; envelope?: number[] }> = {
      button: {
        frequency: 800,
        duration: 0.1,
        type: 'sine',
        envelope: [0.3, 0.1]
      },
      link: {
        frequency: 600,
        duration: 0.08,
        type: 'sine',
        envelope: [0.2, 0.05]
      },
      nav: {
        frequency: 1000,
        duration: 0.12,
        type: 'sine',
        envelope: [0.4, 0.15]
      },
      card: {
        frequency: 400,
        duration: 0.15,
        type: 'sine',
        envelope: [0.3, 0.2]
      },
      filter: {
        frequency: 700,
        duration: 0.1,
        type: 'triangle',
        envelope: [0.35, 0.1]
      },
      icon: {
        frequency: 1200,
        duration: 0.06,
        type: 'sine',
        envelope: [0.25, 0.05]
      },
      default: {
        frequency: 500,
        duration: 0.1,
        type: 'sine',
        envelope: [0.3, 0.1]
      }
    };

    const soundConfig = sounds[type];
    oscillator.frequency.value = soundConfig.frequency;
    oscillator.type = soundConfig.type;

    // Apply envelope for smoother sound
    const envelope = soundConfig.envelope || [0.3, 0.1];
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(this.volume * envelope[0], now + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, now + soundConfig.duration * envelope[1]);

    oscillator.start(now);
    oscillator.stop(now + soundConfig.duration);
  }
}

// Singleton instance
export const clickSoundManager = new ClickSoundManager();
