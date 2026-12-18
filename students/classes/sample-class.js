/* ==========================================================================
   CLASS CONTENT PACK: sample-class
   --------------------------------------------------------------------------
   Every student in students-config.js with  classId: 'sample-class'
   automatically receives ALL content in this file!

   Edit this single file to update vocab cards, sentence cards, worksheets,
   stories, weekly goals, or games/projects for the entire class at once.
   ========================================================================== */

window.registerStudentClass('sample-class', {
    className: 'Unit 1 — Everyday Stories & Night Market Adventures (Test Class)',

    weeklyGoals: [
        'Review all 6 Vocabulary Cards and mark the ones you know without peeking.',
        'Say all 5 Sentence Cards out loud before flipping them over.',
        'Complete the Test Worksheet and aim for at least 5/7.',
        'Read the Test Story and think about your answers to the 3 discussion questions.'
    ],

    /* ----------------------------------------------------------------------
       GAMES & PROJECTS (Add links to uploaded HTML games, stories, or files)
       ---------------------------------------------------------------------- */
    projects: [
        /*
        Example item — uncomment or copy to add a project/game for the whole class:
        {
            title: 'Dinosaur Kids Showcase',
            tag: 'Project • Fun',
            description: 'Check out the Dinosaur Kids pixel art and stories.',
            href: '../dinosaurkids.html'
        }
        */
    ],

    /* ----------------------------------------------------------------------
       VOCABULARY CARDS (Copy any { ... } block to add more cards)
       ---------------------------------------------------------------------- */
    vocabCards: [
        {
            id: 'u1-crowded',
            word: 'crowded',
            partOfSpeech: 'Adjective',
            meaning: 'Full of people, leaving little space to move. (擁擠的、人很多的)',
            example: '"The night market gets very crowded on Saturday evenings."'
        },
        {
            id: 'u1-notice',
            word: 'notice',
            partOfSpeech: 'Verb',
            meaning: 'To see, hear, or become aware of something. (注意到、察覺)',
            example: '"I didn\'t notice the dark clouds until it started to drizzle."'
        },
        {
            id: 'u1-generous',
            word: 'generous',
            partOfSpeech: 'Adjective',
            meaning: 'Happy to give or share more than expected. (慷慨的、大方的)',
            example: '"The noodle stall owner was generous and gave us extra soup."'
        },
        {
            id: 'u1-hesitate',
            word: 'hesitate',
            partOfSpeech: 'Verb',
            meaning: 'To pause for a moment before doing or saying something. (猶豫)',
            example: '"Don\'t hesitate to ask if you don\'t understand a new word."'
        },
        {
            id: 'u1-shelter',
            word: 'shelter',
            partOfSpeech: 'Noun',
            meaning: 'A place that protects you from bad weather or danger. (遮蔽處、避雨的地方)',
            example: '"We ran under the awning to find shelter from the sudden rain."'
        },
        {
            id: 'u1-grateful',
            word: 'grateful',
            partOfSpeech: 'Adjective',
            meaning: 'Feeling thankful for someone\'s kindness or help. (感激的、心懷感謝的)',
            example: '"She was grateful when a stranger shared an umbrella with her."'
        }
    ],

    /* ----------------------------------------------------------------------
       SENTENCE CARDS (Chinese prompt on front, natural English + tip on back)
       ---------------------------------------------------------------------- */
    sentenceCards: [
        {
            pattern: 'Pattern: Even though ...',
            prompt: '雖然夜市人很多，但我還是玩得很開心。',
            english: '"Even though the night market was crowded, I still had a great time."',
            tip: 'Tip: Never use "but" in the same sentence as "even though"!'
        },
        {
            pattern: 'Pattern: didn\'t notice ... until ...',
            prompt: '我直到走出捷運站才注意到下雨了。',
            english: '"I didn\'t notice it was raining until I walked out of the MRT station."',
            tip: 'Tip: Great pattern for telling stories about surprises.'
        },
        {
            pattern: 'Pattern: Would you mind if ...',
            prompt: '你介意我坐在這個空位嗎？',
            english: '"Would you mind if I sat in this empty seat?"',
            tip: 'Tip: To say "Go ahead!", answer "Not at all!" (not "Yes!").'
        },
        {
            pattern: 'Pattern: used to ...',
            prompt: '我以前很怕跟外國人講英文。',
            english: '"I used to be nervous about speaking English with foreigners."',
            tip: 'Tip: "Used to" describes a past habit or feeling that changed.'
        },
        {
            pattern: 'Pattern: Don\'t hesitate to ...',
            prompt: '如果有任何問題，別猶豫直接問我就好。',
            english: '"If you have any questions, don\'t hesitate to ask me."',
            tip: 'Tip: Very polite and warm for emails or daily conversation.'
        }
    ],

    /* ----------------------------------------------------------------------
       WORKSHEETS (You can add multiple worksheets to this list!)
       ---------------------------------------------------------------------- */
    worksheets: [
        {
            id: 'unit-1-review',
            title: 'Unit 1 Test Worksheet',
            subtitle: 'Review the vocabulary and sentence patterns below. Click Check Answers when you finish!',
            wordBank: ['crowded', 'shelter', 'generous', 'grateful'],
            fillBlanks: [
                {
                    before: 'When the typhoon started, the stray cat looked for',
                    after: 'under a parked car.',
                    answer: 'shelter'
                },
                {
                    before: 'The bakery was so',
                    after: 'that we had to wait outside for ten minutes.',
                    answer: 'crowded'
                },
                {
                    before: 'My grandmother is very',
                    after: '— she always sends me home with extra fruit.',
                    answer: 'generous'
                },
                {
                    before: 'I felt really',
                    after: 'when my friend helped me carry my heavy bag upstairs.',
                    answer: 'grateful'
                }
            ],
            multipleChoice: [
                {
                    question: 'Choose the grammatically natural sentence:',
                    options: [
                        { value: 'a', label: 'Even though it rained, but we walked home.' },
                        { value: 'b', label: 'Even though it rained, we walked home.' },
                        { value: 'c', label: 'Even though rained, we walk home.' }
                    ],
                    answer: 'b'
                },
                {
                    question: 'Someone asks: "Would you mind if I opened the window?" You are totally fine with it. What is the best reply?',
                    options: [
                        { value: 'a', label: 'Yes, please!' },
                        { value: 'b', label: 'Yes, I mind.' },
                        { value: 'c', label: 'Not at all, go right ahead.' }
                    ],
                    answer: 'c'
                },
                {
                    question: '"I didn\'t _____ my keys were missing until I reached my front door."',
                    options: [
                        { value: 'a', label: 'notice' },
                        { value: 'b', label: 'hesitate' },
                        { value: 'c', label: 'shelter' }
                    ],
                    answer: 'a'
                }
            ],
            freeWritePrompt: 'Use the word "hesitate" or the pattern "used to" to write one true sentence about yourself:'
        }
    ],

    /* ----------------------------------------------------------------------
       STORIES (You can add multiple stories to this list!)
       Wrap vocabulary words with {{word}} to highlight them automatically.
       ---------------------------------------------------------------------- */
    stories: [
        {
            id: 'night-market-umbrella',
            title: 'The Night Market Umbrella',
            meta: 'Test Reading Story • Level: Pre-Intermediate / Intermediate • Uses all 6 Unit 1 vocabulary words',
            paragraphs: [
                'Friday evening in Kaohsiung started warm and dry. Leo walked into the night market with only one goal: a bowl of hot scallion pancakes and a cup of cold winter melon tea. As usual, the narrow lane was already {{crowded}} with families, scooters inching along the side street, and the sizzling sound of stinky tofu.',
                'Because Leo was busy choosing which drink stall had the shortest line, he didn\'t {{notice}} the sky turning dark purple overhead. Suddenly, fat raindrops began tapping loudly on the plastic roofs. Within thirty seconds, a gentle drizzle turned into a heavy downpour.',
                'Everyone hurried to find {{shelter}} under the shop awnings. Leo stood beside an old sweet-potato stand, watching puddles grow around his sneakers. He had left his umbrella at home on the shoe rack.',
                '"You look like you\'re waiting for the rain to stop until tomorrow," an auntie behind the sweet-potato cart laughed. She reached behind her stool and pulled out a bright yellow convenience-store umbrella. "Take this one. I have a raincoat."',
                'Leo began to {{hesitate}}. "Oh, I couldn\'t—what if you need it later?"',
                '"Don\'t be silly," she said, pressing the handle into his palm. "Just bring it back next time you want a roasted sweet potato."',
                'Leo smiled, feeling deeply {{grateful}} for such a {{generous}} neighbor. Even though his shoes got a little wet on the walk to the MRT, he decided right then that next Friday he would buy two sweet potatoes—and return the yellow umbrella freshly dried.'
            ],
            discussionQuestions: [
                'Why didn\'t Leo notice that it was about to rain?',
                'Why did Leo hesitate when the auntie offered him the yellow umbrella?',
                'Has a stranger ever done something kind or generous for you? Tell the story!'
            ],
            vocabNotes: [
                { term: 'crowded', definition: 'Full of people with very little space. (擁擠的)', example: 'The MRT is crowded at 6 PM.' },
                { term: 'notice', definition: 'To see or realize something. (注意到)', example: 'Did you notice her new haircut?' },
                { term: 'shelter', definition: 'A safe covered place out of rain or wind. (遮蔽處)', example: 'We found shelter inside a 7-Eleven.' },
                { term: 'hesitate', definition: 'To pause because you aren\'t sure. (猶豫)', example: 'He hesitated before jumping into the cold pool.' },
                { term: 'grateful', definition: 'Feeling thankful for help or kindness. (感激的)', example: 'I\'m grateful for your patience.' },
                { term: 'generous', definition: 'Willing to give and share freely. (慷慨大方的)', example: 'It was generous of her to lend the umbrella.' }
            ]
        }
    ]
});
