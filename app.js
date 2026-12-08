const dialog = document.querySelector('#ask-dialog');
document.querySelectorAll('[data-open-ask]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.querySelector('#close-ask').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
    if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
            dialog.close();
    }
});

const answers = [{
    question: 'What kind of work do you do?',
    answer: 'My experience spans AI model evaluation, data auditing, process automation, and operations. Across those settings, I check details, investigate inconsistencies, and turn complex rules and records into reliable workflows and clear decisions.',
}, {
    question: 'What is your AI experience?',
    answer: 'Since August 2023, I have evaluated frontier LLM responses, engineered multi-step adversarial prompts, authored gold-standard reasoning paths, and broken down model failures into diagnostic rationales for reward-model calibration. I also audit peer annotations against strict taxonomies, maintaining a 98% quality assurance score.',
}, {
    question: 'Have you built anything with Python?',
    answer: 'At Dialight, I co-developed a Python application with a salesperson to automate product eligibility checks for rebate programs with 100% audited accuracy. It parsed 14-character SKUs and applied conditional business rules based on each character and combination. I also used Python and Jupyter Notebook for data preparation and predictive modeling in my data analytics capstone.',
}, {
    question: 'How do you verify information?',
    answer: 'I trace claims to primary or authoritative sources, cross-check independent records, and investigate discrepancies—such as reconciling Ship & Debit claims or achieving 93%+ data completion across 3,500+ SKUs in IDEA. I separate genuine corroboration from surface-level plausibility and document the evidence behind every conclusion.',
}, {
    question: 'What did you manage in operations?',
    answer: 'At Doherty Enterprises, I directed daily operations for a $4.5 million location and led a team of ~50 employees across inventory, purchasing, forecasting, scheduling, and payroll preparation. Using standardized checklists and operational controls, we scored 902/1000 on our biannual corporate inspection (surpassing the 800s peer average), reduced labor costs from 20% to 16%, and cut product waste by ~10%.',
}, {
    question: 'What did you study?',
    answer: 'I earned a B.S. in Data Analytics from Western Governors University in 2022 and an A.S. in Information Technology from Ocean County College in 2021. My coursework covered Python, SQL, data preparation, statistical analysis, and machine learning. Beyond data, I love figuring out how systems fit together—from car repairs and home renovation to Prolog (Programming in Logic).',
}, {
    question: 'How can I contact you?',
    answer: 'Use the Email Me button in the contact section to reach me at courtney.stenstrom3@gmail.com, connect with me on LinkedIn, or download my résumé directly from this page for my full experience and contact details.',
}, {
    question: 'Who are you beyond work?',
    answer: 'Ha, I\'m just me! I love the mountains and hiking. I have a German Shepherd named Linux who is my best friend and partner in crime. I love building stuff, and have made custom furniture and closet systems for myself. Sometimes I even pretend I enjoy working on the car!'
}];

const questions = document.querySelector('#questions');
answers.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.question;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
        questions.querySelectorAll('button').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        const heading = document.createElement('h3');
        heading.textContent = item.question;
        const paragraph = document.createElement('p');
        paragraph.textContent = item.answer;
        const nodes = [heading, paragraph];
        if (item.source) {
            const source = document.createElement('small');
            source.textContent = item.source;
            nodes.push(source);
        }
        document.querySelector('#answer').replaceChildren(...nodes);
    });
    questions.append(button);
});

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(other => {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', String(other === button));
    });
    let count = 0;
    document.querySelectorAll('[data-category]').forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
        if (!card.hidden) count++;
    });
    document.querySelector('#filter-status').textContent = `${count} work examples shown.`;
}));

document.querySelector('#year').textContent = new Date().getFullYear();
