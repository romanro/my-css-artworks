import { Crossbones, stages, type Stage } from './Crossbones';

const notes: Record<Stage, { title: string; text: string }> = {
    sketch: {
        title: 'The first sketch',
        text: 'I started with a rounded skull, a triangular nose and two bones crossed beneath the jaw.',
    },
    face: {
        title: 'Shaping the face',
        text: 'I curved the brows and layered gradients around the eyes to give the sockets depth.',
    },
    grin: {
        title: 'Building the grin',
        text: 'I used two HTML lists for the teeth. Each list item became a single tooth.',
    },
    shaded: {
        title: 'Shading the jaw',
        text: 'I added shadows along the jaw and refined the shapes of the teeth.',
    },
    gold: {
        title: 'The gold tooth',
        text: 'I gave one front tooth a gold gradient and added shadows where the teeth meet the jaw.',
    },
    finished: {
        title: 'A glint of gold',
        text: 'I added a tiny four-pointed star that flashes across the gold tooth every few seconds.',
    },
};

export const crossbonesStory = {
    intro: 'A skull, two crossed bones and one gold tooth.',
    size: 500,
    steps: stages.map(stage => ({
        ...notes[stage],
        drawing: <Crossbones stage={stage} />,
    })),
};
