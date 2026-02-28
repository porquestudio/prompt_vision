import { useState } from 'react';
import { WizardStep1 } from '../components/wizard/WizardStep1';
import { WizardStep2 } from '../components/wizard/WizardStep2';
import { WizardStep3 } from '../components/wizard/WizardStep3';
import { WizardStep4 } from '../components/wizard/WizardStep4';
import { WizardStep5 } from '../components/wizard/WizardStep5';
import { WizardStep6 } from '../components/wizard/WizardStep6';
import { WizardStep7 } from '../components/wizard/WizardStep7';
import { WizardStep8 } from '../components/wizard/WizardStep8';

export function WizardPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 8;

    const [promptData, setPromptData] = useState({
        // Step 1: Personagem
        gender: 'Feminino',
        age: 'Jovem Adulto',
        ethnicity: 'Caucasiano',
        hair: 'Longo e liso',
        eyes: 'Castanhos',
        bodyType: 'Atlético',
        useReferenceImage: false,
        // Step 2: Direção de Modelo
        posture: 'Em pé',
        expression: 'Séria',
        gaze: 'Para a câmera',
        customClothing: '',
        // Step 3: Iluminação
        lighting: 'Cinematográfico',
        lightingIntensity: 'Média',
        // Step 4: Direção Fotográfica
        camera: 'Lente 85mm',
        angle: 'Nível do Olho',
        // Step 5: Cenário / Fundo
        location: 'Estúdio',
        weather: 'Limpo',
        customScenario: '',
        // Step 6: Estilo Visual
        visualStyle: 'Fotorrealista',
        // Step 7: Câmera e Técnica
        cameraModel: 'Sony A7R IV',
    });

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const updateData = (key: string, value: string) => {
        setPromptData(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gv-dark/95 flex flex-col items-center py-12 px-4 md:px-8 overflow-y-auto">
            <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col">
                {currentStep === 1 && (
                    <WizardStep1
                        data={promptData} updateData={updateData}
                        onNext={nextStep} stepNum={1} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 2 && (
                    <WizardStep2
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={2} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 3 && (
                    <WizardStep3
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={3} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 4 && (
                    <WizardStep4
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={4} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 5 && (
                    <WizardStep5
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={5} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 6 && (
                    <WizardStep6
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={6} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 7 && (
                    <WizardStep7
                        data={promptData} updateData={updateData}
                        onNext={nextStep} onPrev={prevStep} stepNum={7} totalSteps={totalSteps}
                    />
                )}
                {currentStep === 8 && (
                    <WizardStep8
                        data={promptData}
                        onPrev={prevStep} stepNum={8} totalSteps={totalSteps}
                    />
                )}
            </div>
        </div>
    );
}
