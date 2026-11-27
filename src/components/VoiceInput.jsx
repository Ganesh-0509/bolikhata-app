import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, AlertCircle } from 'lucide-react';
import { PRESET_TRANSACTIONS } from '../utils/hinglishParser';

export default function VoiceInput({ onTranscript, demoMode = false }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);
  const [supported, setSupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if Speech Recognition is supported
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'hi-IN'; // Hindi (India)

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptPiece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPiece;
          } else {
            interimTranscript += transcriptPiece;
          }
        }

        const fullTranscript = finalTranscript || interimTranscript;
        setTranscript(fullTranscript);

        if (finalTranscript && onTranscript) {
          onTranscript(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);

        switch(event.error) {
          case 'not-allowed':
            setError('Microphone permission denied. Please enable microphone access in browser settings.');
            break;
          case 'no-speech':
            setError('No speech detected. Please try again.');
            break;
          case 'network':
            setError('Network error. Please check your internet connection.');
            break;
          default:
            setError(`Error: ${event.error}`);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      setSupported(false);
      setError('Speech recognition not supported in this browser. Use Chrome or Edge.');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setError(null);
      setTranscript('');
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        setError('Failed to start microphone. Please try again.');
        console.error(err);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handlePresetClick = (presetText) => {
    setTranscript(presetText);
    if (onTranscript) {
      onTranscript(presetText);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Volume2 className="text-mandi-primary" size={28} />
          Voice Input
        </h2>
        <p className="text-gray-600">Speak the transaction details or use preset examples below</p>
      </div>

      {/* Voice Recording Button */}
      {supported && !demoMode ? (
        <div className="mb-6">
          <button
            onClick={isListening ? stopListening : startListening}
            disabled={!supported}
            className={`w-full py-6 px-8 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-3 ${
              isListening
                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                : 'bg-mandi-primary hover:bg-mandi-secondary text-white shadow-lg hover:shadow-xl'
            } ${!supported ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isListening ? (
              <>
                <MicOff size={28} />
                Stop Recording
              </>
            ) : (
              <>
                <Mic size={28} />
                Start Recording
              </>
            )}
          </button>
        </div>
      ) : null}

      {/* Demo Mode Notice */}
      {demoMode && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800 text-sm flex items-center gap-2">
            <AlertCircle size={18} />
            <span><strong>Demo Mode:</strong> Use preset buttons below. Live voice input disabled for consistent demo experience.</span>
          </p>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 text-sm flex items-center gap-2">
            <AlertCircle size={18} />
            {error}
          </p>
        </div>
      )}

      {/* Transcript Display */}
      {transcript && (
        <div className="mb-6 p-6 bg-gray-50 border-2 border-mandi-primary rounded-lg">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">TRANSCRIPT:</h3>
          <p className="text-lg text-gray-800 font-mono leading-relaxed">{transcript}</p>
        </div>
      )}

      {/* Preset Examples */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Quick Examples (Click to Use):</h3>
        <div className="space-y-3">
          {PRESET_TRANSACTIONS.map((preset, index) => (
            <button
              key={index}
              onClick={() => handlePresetClick(preset.text)}
              className="w-full p-4 text-left bg-gradient-to-r from-mandi-light to-green-50 hover:from-mandi-primary hover:to-mandi-secondary hover:text-white rounded-lg border-2 border-mandi-primary transition-all duration-200 group"
            >
              <div className="flex items-start gap-3">
                <span className="bg-mandi-primary text-white px-3 py-1 rounded-full text-sm font-bold group-hover:bg-white group-hover:text-mandi-primary transition-colors">
                  Preset {index + 1}
                </span>
                <p className="text-sm font-mono flex-1 text-gray-700 group-hover:text-white transition-colors">
                  {preset.text}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      {!demoMode && supported && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-semibold text-yellow-900 mb-2">Speaking Tips:</h4>
          <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
            <li>Speak clearly and at normal pace</li>
            <li>Include: lot number, farmer name, crop, bag count, katoti, rate, buyer</li>
            <li>Mix Hindi-English-Punjabi is supported (e.g., "chalis katta" = 40 bags)</li>
            <li>Example: "Lot 34, Ramesh, chana, chalis katta, do kilo katoti, 5280, buyer Singh"</li>
          </ul>
        </div>
      )}
    </div>
  );
}
