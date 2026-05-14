/**
 * Translation Helper Script - Using OVHCloud AI
 * 
 * Uses your existing OVHCloud AI infrastructure via the proxy.
 * No external API keys needed!
 * 
 * Usage:
 * 1. Add new English keys to translations.ts
 * 2. Run: npm run translate
 * 
 * The script will:
 * - Find English text that needs translation
 * - Use your OVH AI proxy (172.20.0.1:8888) to translate
 * - Show you NL, DE, FR translations
 */

import * as dotenv from 'dotenv';

dotenv.config();

// Use direct OVH AI endpoint
const OVH_ENDPOINT = 'https://qwen3-coder-30b-a3b-instruct.endpoints.kepler.ai.cloud.ovh.net/api/openai_compat/v1/chat/completions';
const OVH_API_KEY = process.env.OVH_AI_API_KEY || '';

interface TranslationRequest {
  text: string;
  targetLang: 'nl' | 'de' | 'fr';
}

async function translateWithOVH(text: string, targetLang: string): Promise<string> {
  const langNames = {
    nl: 'Dutch (Nederlands)',
    de: 'German (Deutsch)',
    fr: 'French (Français)'
  };

  const prompt = `Translate the following English text to ${langNames[targetLang as keyof typeof langNames]}. 
Only return the translation, nothing else. No explanations, no quotes, just the translated text.

English text: "${text}"

Translation:`;

  try {
    const response = await fetch(OVH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OVH_API_KEY}`
      },
      body: JSON.stringify({
        model: 'qwen3-coder-30b-a3b-instruct',
        messages: [
          {
            role: 'system',
            content: 'You are a professional translator. Translate accurately and naturally. Return only the translation without any additional text, quotes, or explanations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 200
      })
    });

    if (!response.ok) {
      throw new Error(`OVH AI responded with ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();
    const translation = data.choices[0]?.message?.content?.trim() || text;
    
    // Clean up any quotes or extra formatting
    return translation.replace(/^["']|["']$/g, '').trim();
  } catch (error) {
    console.error(`   ❌ Translation error:`, error);
    return text; // Return original on error
  }
}

async function main() {
  console.log('🌍 Translation Helper - OVHCloud AI\n');
  console.log(`🔗 Using endpoint: ${OVH_ENDPOINT}\n`);
  
  // Strings to translate - edit this array!
  const testStrings = [
    'Error reduction',
    'Processing time',
    'Annual savings',
    'Upload Manifest Documents',
    'AI Extraction & Validation',
    'Optimized Loading Plan'
  ];

  console.log('🧪 Translating with your OVHCloud AI...\n');

  for (const text of testStrings) {
    console.log(`📝 English: "${text}"`);
    
    try {
      const [nl, de, fr] = await Promise.all([
        translateWithOVH(text, 'nl'),
        translateWithOVH(text, 'de'),
        translateWithOVH(text, 'fr')
      ]);
      
      console.log(`   🇳🇱 Dutch:   "${nl}"`);
      console.log(`   🇩🇪 German:  "${de}"`);
      console.log(`   🇫🇷 French:  "${fr}"`);
      console.log('');
    } catch (error) {
      console.error(`   ❌ Error: ${error}`);
    }
  }

  console.log('✅ Translation complete!\n');
  console.log('💡 To translate more text:');
  console.log('   1. Edit scripts/translate-helper.ts');
  console.log('   2. Modify the testStrings array');
  console.log('   3. Run: npm run translate\n');
}

main().catch(console.error);
