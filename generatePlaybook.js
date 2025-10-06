#!/usr/bin/env node

/**
 * Playbook Generator for maybeupdated.com
 *
 * Generates a JSON file containing 360 evolving states of a Terms of Service document.
 * Each state represents a snapshot at a specific point in time, with progressive changes
 * that make the document increasingly complex, contradictory, and impossible to agree to.
 */

const fs = require('fs');
const path = require('path');

// Base Terms of Service template
const baseToS = {
  introduction: "Welcome to our service. These terms and conditions outline the rules and regulations for the use of our Website.",
  userResponsibilities: "Users must provide accurate information and maintain the confidentiality of their account credentials. You agree to use the service in compliance with all applicable laws.",
  intellectualProperty: "All content on this website, including text, graphics, logos, and software, is the property of the Company and is protected by copyright laws.",
  limitationOfLiability: "The Company shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.",
  governingLaw: "These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the Company operates."
};

// Evolution rules: define how each section can mutate
const evolutionStrategies = {
  // Word replacement strategies
  wordSwaps: [
    { from: /\buse\b/g, to: 'utilization' },
    { from: /\brules\b/g, to: 'covenants' },
    { from: /\bwebsite\b/gi, to: 'digital platform' },
    { from: /\bservice\b/g, to: 'offering' },
    { from: /\bagree\b/g, to: 'covenant and affirm' },
    { from: /\bprovide\b/g, to: 'furnish' },
    { from: /\binformation\b/g, to: 'data and particulars' },
    { from: /\bcontent\b/g, to: 'materials and intellectual works' },
    { from: /\bCompany\b/g, to: 'Corporate Entity' },
    { from: /\bliable\b/g, to: 'held accountable' },
    { from: /\bdamages\b/g, to: 'pecuniary losses' },
    { from: /\blaws\b/g, to: 'statutes and regulations' }
  ],

  // Clause additions
  clauseAdditions: [
    "By accessing this service, you irrevocably waive all rights to dispute resolution through any judicial or arbitrative means.",
    "The Company reserves the unilateral right to modify, suspend, or terminate your access without prior notice or justification.",
    "You hereby grant the Company perpetual, worldwide, royalty-free license to any content, data, thoughts, or ideas you transmit through the service.",
    "Users acknowledge that all communications may be monitored, recorded, and utilized for any purpose the Company deems appropriate.",
    "You expressly consent to the collection, storage, and sale of any personal information to third parties at the Company's sole discretion.",
    "The Company assumes no responsibility for the accuracy, completeness, or reliability of any content provided through this service.",
    "By continuing to use this service, you agree to indemnify and hold harmless the Company from any claims arising from your use.",
    "These terms constitute the entire agreement and supersede all prior communications, representations, or agreements, whether oral or written.",
    "You acknowledge that the Company may change these terms at any time, and your continued use constitutes acceptance of such changes.",
    "Any disputes shall be resolved exclusively in the courts of a jurisdiction selected solely by the Company."
  ],

  // Section rewrites (more convoluted versions)
  sectionRewrites: {
    introduction: [
      "Welcome to our esteemed service. These terms and conditions, hereafter referred to as 'The Agreement,' outline the foundational rules and regulations for the utilization of our digital platform.",
      "Welcome to our esteemed service. This binding legal Agreement outlines the foundational rules, regulations, and covenants for the utilization of our digital platform and all associated offerings.",
      "Greetings, prospective user. The present document constitutes a legally binding covenant that delineates the comprehensive framework governing your interaction with our digital platform.",
      "We hereby extend our salutations to you, the end-user. This document, which shall be construed as a binding legal instrument, establishes the parameters within which you may engage with our proprietary digital infrastructure."
    ],
    userResponsibilities: [
      "Users must furnish accurate data and particulars and maintain the confidentiality of their account credentials. You covenant and affirm to use the offering in compliance with all applicable statutes and regulations.",
      "End-users are obligated to furnish truthful, complete, and current data and particulars, and to preserve the confidentiality of authentication credentials. You irrevocably covenant to utilize the offering in strict accordance with all applicable statutory and regulatory frameworks.",
      "Each user bears the affirmative duty to provide veracious information and to safeguard the integrity of access credentials. Furthermore, users shall ensure their conduct aligns with all relevant legal mandates and regulatory provisions.",
      "It is incumbent upon users to tender accurate representations and to maintain inviolate the security of their authentication mechanisms. Users additionally covenant to conform their utilization to the entirety of applicable legal and regulatory requirements, as may be amended from time to time."
    ],
    intellectualProperty: [
      "All materials and intellectual works on this digital platform, including but not limited to text, graphics, logos, and software, is the exclusive property of the Corporate Entity and is protected by applicable copyright statutes and regulations.",
      "The entirety of materials and intellectual works contained within this digital platform, encompassing without limitation textual content, graphical elements, proprietary marks, and software applications, constitutes the exclusive property of the Corporate Entity and enjoys protection under all applicable intellectual property statutes.",
      "All content, materials, and intellectual property embodied in or accessible through this platform—including but not limited to literary works, visual representations, trade designations, and computer programs—remain the sole and exclusive property of the Corporate Entity, protected by copyright, trademark, and other applicable laws.",
      "The Corporate Entity retains all right, title, and interest in and to the intellectual works and materials accessible via this platform, which protection extends to, without limitation, copyrightable content, graphical renderings, distinctive marks, and software code, all of which are safeguarded pursuant to applicable intellectual property law."
    ],
    limitationOfLiability: [
      "The Corporate Entity shall not be held accountable for any indirect, incidental, or consequential pecuniary losses arising from your utilization of the offering.",
      "Under no circumstances shall the Corporate Entity bear liability for indirect, incidental, special, consequential, or punitive pecuniary losses or damages arising out of or relating to your utilization of or inability to utilize the offering.",
      "The Corporate Entity expressly disclaims all liability for any form of indirect, incidental, consequential, exemplary, or punitive damages, howsoever arising, whether in contract, tort, or otherwise, relating to your use of the offering.",
      "In no event shall the Corporate Entity, its officers, directors, employees, or agents be held accountable for any indirect, incidental, consequential, special, exemplary, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising from your access to or use of the offering, even if advised of the possibility of such damages."
    ],
    governingLaw: [
      "These terms shall be governed by and construed in accordance with the statutes and regulations of the jurisdiction in which the Corporate Entity operates.",
      "This Agreement shall be governed by, and construed in accordance with, the statutes and regulations of the jurisdiction selected by the Corporate Entity, without regard to its conflict of law provisions.",
      "The interpretation, validity, and enforcement of this Agreement shall be governed exclusively by the laws of such jurisdiction as the Corporate Entity may designate, without giving effect to any principles of conflicts of law.",
      "This Agreement, and any disputes arising hereunder, shall be governed by and construed in accordance with the substantive laws of the jurisdiction unilaterally determined by the Corporate Entity, excluding any choice of law rules that might otherwise apply the laws of another jurisdiction."
    ]
  },

  // Contradictory statements
  contradictions: [
    "Notwithstanding any prior provision, users retain no rights whatsoever.",
    "The foregoing limitations shall not apply, except when they do.",
    "While we respect your privacy, we make no guarantees regarding the confidentiality of your information.",
    "These terms are subject to change without notice, but we will always notify you of changes.",
    "You may terminate your account at any time, provided that termination is not permitted under any circumstances.",
    "The Company makes no warranties, express or implied, except for the warranties explicitly stated herein, which may not exist."
  ]
};

/**
 * Generates the playbook with 360 states
 */
function generatePlaybook() {
  console.log('Starting playbook generation...');
  console.log(`Target: ${360} states\n`);

  const playbook = [];
  const numStates = 360; // One hour at 10-second intervals

  // Start with the base ToS
  let currentState = Object.values(baseToS).join(' ');
  playbook.push({
    id: 0,
    content: currentState
  });

  console.log('✓ Created initial state (0/360)');

  // Track which rewrites we've used for each section
  const rewriteIndices = {
    introduction: 0,
    userResponsibilities: 0,
    intellectualProperty: 0,
    limitationOfLiability: 0,
    governingLaw: 0
  };

  // Track added clauses to avoid too much repetition
  const usedClauses = new Set();

  for (let i = 1; i < numStates; i++) {
    // Log progress every 50 states
    if (i % 50 === 0) {
      console.log(`  Generating state ${i}/${numStates}...`);
    }

    let newState = currentState;

    // Make changes much more gradually - only one small change every 3-5 states
    const shouldMakeChange = i % 3 === 0; // Only change every 3rd state

    if (!shouldMakeChange) {
      // No change this iteration - just repeat the current state
      playbook.push({
        id: i,
        content: newState
      });
      continue;
    }

    // Determine what type of change to make (weighted toward smaller changes)
    const changeType = i % 8;

    switch (changeType) {
      case 0: // Word swap - ONLY FIRST OCCURRENCE
      case 1:
        const swap = evolutionStrategies.wordSwaps[Math.floor(i / 3) % evolutionStrategies.wordSwaps.length];
        // Replace only the FIRST match, not all
        const match = newState.match(swap.from);
        if (match) {
          newState = newState.replace(swap.from, swap.to);
        }
        break;

      case 2: // Add a clause (less frequently)
        if (i > 50 && i % 15 === 0) { // Only every 15 states and after state 50
          const availableClauses = evolutionStrategies.clauseAdditions.filter(
            (_, idx) => !usedClauses.has(idx)
          );
          if (availableClauses.length > 0) {
            const clauseIdx = Math.floor(Math.random() * availableClauses.length);
            const clause = availableClauses[clauseIdx];
            newState = newState + ' ' + clause;
            usedClauses.add(evolutionStrategies.clauseAdditions.indexOf(clause));
          }
        }
        break;

      case 3: // Rewrite a section (very gradually)
        if (i > 20 && i % 25 === 0) { // Only every 25 states
          const sections = Object.keys(evolutionStrategies.sectionRewrites);
          const sectionToRewrite = sections[Math.floor(i / 50) % sections.length];
          const rewrites = evolutionStrategies.sectionRewrites[sectionToRewrite];

          if (rewriteIndices[sectionToRewrite] < rewrites.length) {
            const oldText = rewriteIndices[sectionToRewrite] === 0
              ? baseToS[sectionToRewrite]
              : rewrites[rewriteIndices[sectionToRewrite] - 1];
            const newText = rewrites[rewriteIndices[sectionToRewrite]];

            newState = newState.replace(oldText, newText);
            rewriteIndices[sectionToRewrite]++;
          }
        }
        break;

      case 4: // Add a contradiction (rare)
        if (i > 100 && i % 40 === 4) { // Very infrequent
          const contradiction = evolutionStrategies.contradictions[
            Math.floor(i / 40) % evolutionStrategies.contradictions.length
          ];
          newState = newState + ' ' + contradiction;
        }
        break;

      case 5: // Minor modification - add single word of legalese
      case 6:
      case 7:
        const singleWords = ['aforementioned', 'herein', 'thereof', 'hereinafter', 'whereby'];
        const word = singleWords[Math.floor(i / 3) % singleWords.length];
        const words = newState.split(' ');
        const insertPos = Math.min(words.length - 1, 15 + (i % 20));
        words.splice(insertPos, 0, word);
        newState = words.join(' ');
        break;
    }

    // Always add the state
    playbook.push({
      id: i,
      content: newState
    });
    currentState = newState;
  }

  console.log(`\n✓ Generation complete! Created ${playbook.length} states`);
  return playbook;
}

/**
 * Main execution
 */
function main() {
  console.log('Generating playbook for maybeupdated.com...');
  console.log('This will create 360 states of evolving Terms of Service text.');

  const playbook = generatePlaybook();
  const outputPath = path.join(__dirname, 'playbook.json');

  fs.writeFileSync(outputPath, JSON.stringify(playbook, null, 2), 'utf-8');

  console.log(`✓ Successfully generated ${playbook.length} states`);
  console.log(`✓ Playbook saved to: ${outputPath}`);
  console.log(`✓ File size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);
}

// Run the generator
main();
