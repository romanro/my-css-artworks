import { Sunset } from './Sunset';

export const sunsetStory = {
    intro: 'The last light on a quiet stretch of sea.',
    size: 500,
    steps: [
        {
            title: 'The evening sky',
            text: 'I blended violet into coral and gold, then stretched thin clouds across the sky with box shadows.',
            drawing: <Sunset stage='sky' />,
        },
        {
            title: 'A low sun',
            text: 'I drew a pale yellow circle and layered two soft shadows around it to make the air glow.',
            drawing: <Sunset stage='sun' />,
        },
        {
            title: 'Light on the water',
            text: 'I hid the bottom of the sun behind the sea and broke its reflection into strips of light between two headlands.',
            drawing: <Sunset stage='water' />,
        },
    ],
};
