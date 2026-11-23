// js/curriculum/paiml-unit1.js — PAIML Unit 1 topic list (5 live topics; 1.6–1.8 added in later batches)
export const GROUPS = {
    'tg-ai-intro': [
      { id:'what-is-ai', title:'What Is AI?', desc:'Four ways to define AI, the Turing test and total Turing test, and the rational agent approach.', time:'12 min', href:'what-is-ai.html', status:'active' },
      { id:'foundations-subareas-of-ai', title:'Foundations and Subareas of AI', desc:'The eight disciplines behind AI, its main subareas, task domains, and dated examples of AI today.', time:'12 min', href:'foundations-subareas-of-ai.html', status:'active' },
      { id:'intelligent-agents-environments', title:'Intelligent Agents and Environments', desc:'Agents and rationality, PEAS, environment properties, and the five agent types with diagrams.', time:'15 min', href:'intelligent-agents-environments.html', status:'active' },
    ],
    'tg-uninformed': [
      { id:'problem-formulation-search-basics', title:'Problem Formulation and Search Basics', desc:'Five components of a problem, toy and real-world examples, tree vs graph search, frontier, nodes, queues and performance criteria.', time:'13 min', href:'problem-formulation-search-basics.html', status:'active' },
      { id:'bfs-uniform-cost-search', title:'Breadth-First and Uniform-Cost Search', desc:'Uninformed vs informed search; breadth-first search (FIFO queue) and uniform-cost search (priority queue by path cost), with traces.', time:'13 min', href:'bfs-uniform-cost-search.html', status:'active' },
    ],
};

export const GROUP_LABELS = {
  'tg-ai-intro': '🤖 Introduction to AI',
  'tg-uninformed': '🔍 Uninformed Search',
};
