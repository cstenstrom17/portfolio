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
    answer: 'My experience spans AI training and evaluation, investigative research, data quality, and operations. Across those settings, I check information, investigate inconsistencies, and turn complicated requirements into clear decisions and workflows.',
    source: 'Source: Professional profile and experience'
}, {
    question: 'What is your AI experience?',
    answer: 'I evaluate and compare model responses, write prompts, develop rubrics, review contributor work, and document evaluation decisions. My work includes checking factual accuracy, reasoning quality, instruction following, and the strength of supporting evidence.',
    source: 'Source: AI training and evaluation roles'
}, {
    question: 'Have you built anything with Python?',
    answer: 'At Dialight, I developed a Python application with a salesperson to automate product eligibility determinations for rebate programs with complex rules. I also used Python and Jupyter Notebook for data preparation and machine learning in my data science capstone.',
    source: 'Source: Dialight experience and capstone project'
}, {
    question: 'How do you verify information?',
    answer: 'I trace claims to primary or authoritative sources, compare independent evidence, and investigate contradictions. I distinguish genuine corroboration from sources that repeat the same underlying material, then document the evidence and reasoning behind the conclusion.',
    source: 'Source: Investigative research experience'
}, {
    question: 'What did you manage in operations?',
    answer: 'At Doherty Enterprises / Applebee’s, I managed inventory, purchasing, forecasting, scheduling, payroll preparation, and team training. The operation generated approximately $4.5 million in annual revenue and involved approximately 50 employees. The résumé lists an approximately 10% reduction in product waste, and labor costs fell from approximately 20% to 16%.',
    source: 'Source: Doherty Enterprises / Applebee’s experience'
}, {
    question: 'What did you study?',
    answer: 'I earned a B.S. in Data Science from Western Governors University in 2022 and an A.S. in Information Technology from Ocean County College in 2021. My data science work included Python, SQL, data preparation, statistical analysis, and machine learning.',
    source: 'Source: Education'
}, {
    question: 'How can I contact you?',
    answer: 'Use the Email Courtney button in the contact section to send me a message. You can also download the original résumé from this page for my complete experience and contact information.',
    source: 'Source: Résumé contact information'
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
        const source = document.createElement('small');
        source.textContent = item.source;
        document.querySelector('#answer').replaceChildren(heading, paragraph, source);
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
