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

// User types who make edits
const users = ['Legal', 'Marketing', 'Compliance', 'Executive', 'Engineering'];

// Base Terms of Service template - expanded for more realistic content
const baseToS = {
  introduction: "Welcome to our service. These terms and conditions outline the rules and regulations for the use of our Website. By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use our website if you do not accept all of the terms and conditions stated on this page.",

  userResponsibilities: "Users must provide accurate information and maintain the confidentiality of their account credentials. You agree to use the service in compliance with all applicable laws and regulations. You are responsible for all activities that occur under your account. Users must not engage in any activity that interferes with or disrupts the service or servers connected to the service.",

  intellectualProperty: "All content on this website, including text, graphics, logos, images, audio clips, video clips, and software, is the property of the Company and is protected by international copyright laws. The compilation of all content on this site is the exclusive property of the Company. You may not reproduce, distribute, or transmit any materials from this website without our prior written permission.",

  dataPrivacy: "We collect various types of information in connection with the services we provide, including information you provide directly to us, information about your use of our services, and information we obtain from third-party sources. We use this information to provide, maintain, and improve our services, to develop new services, and to protect our company and our users. We may share this information with third parties for various purposes as described in our Privacy Policy.",

  limitationOfLiability: "The Company shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service. This includes, but is not limited to, damages for loss of profits, goodwill, use, data, or other intangible losses. In no event shall our total liability to you for all damages exceed the amount paid by you to us in the last twelve months.",

  termination: "We may terminate or suspend your account and access to the service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the service will immediately cease. All provisions of the Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, and limitations of liability.",

  governingLaw: "These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the Company operates, without regard to its conflict of law provisions. You agree to submit to the personal jurisdiction of the courts located within that jurisdiction for the purpose of litigating all such claims or disputes."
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
    dataPrivacy: 0,
    limitationOfLiability: 0,
    termination: 0,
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
    let change = null; // Track the change for this state

    // Make changes more gradually - only every 2-3 states
    const shouldMakeChange = i % 2 === 0 || i % 3 === 0;

    if (!shouldMakeChange) {
      // No change this iteration - just repeat the current state
      playbook.push({
        id: i,
        content: newState,
        change: null
      });
      continue;
    }

    // Select a random user for this change
    const user = users[Math.floor(Math.random() * users.length)];

    // Determine what type of change to make
    const changeType = i % 10;

    switch (changeType) {
      case 0: // Word replacement - delete old, add new
      case 1:
      case 5:
        const swap = evolutionStrategies.wordSwaps[Math.floor(i / 3) % evolutionStrategies.wordSwaps.length];
        const match = newState.match(swap.from);
        if (match) {
          const oldWord = match[0];
          const position = newState.indexOf(oldWord);
          newState = newState.replace(swap.from, swap.to);

          change = {
            type: 'replace',
            user: user,
            oldText: oldWord,
            newText: swap.to,
            position: position
          };
        }
        break;

      case 2: // Add a new word/phrase
      case 6:
        const singleWords = ['aforementioned', 'herein', 'thereof', 'hereinafter', 'whereby', 'heretofore'];
        const word = singleWords[Math.floor(Math.random() * singleWords.length)];
        const words = newState.split(' ');
        const insertPos = Math.min(words.length - 1, Math.floor(Math.random() * Math.min(50, words.length)));
        words.splice(insertPos, 0, word);
        newState = words.join(' ');

        change = {
          type: 'add',
          user: user,
          text: word,
          position: currentState.split(' ').slice(0, insertPos).join(' ').length
        };
        break;

      case 3: // Delete a word
        if (i > 30) {
          const wordsToDelete = newState.split(' ');
          if (wordsToDelete.length > 20) {
            const deletePos = Math.floor(Math.random() * Math.min(30, wordsToDelete.length - 10));
            const deletedWord = wordsToDelete[deletePos];
            wordsToDelete.splice(deletePos, 1);
            newState = wordsToDelete.join(' ');

            change = {
              type: 'delete',
              user: user,
              text: deletedWord,
              position: currentState.split(' ').slice(0, deletePos).join(' ').length
            };
          }
        }
        break;

      case 4: // Add a clause
        if (i > 50 && i % 15 === 0) {
          const availableClauses = evolutionStrategies.clauseAdditions.filter(
            (_, idx) => !usedClauses.has(idx)
          );
          if (availableClauses.length > 0) {
            const clauseIdx = Math.floor(Math.random() * availableClauses.length);
            const clause = availableClauses[clauseIdx];
            newState = newState + ' ' + clause;
            usedClauses.add(evolutionStrategies.clauseAdditions.indexOf(clause));

            change = {
              type: 'add',
              user: 'Legal', // Legal always adds clauses
              text: clause,
              position: currentState.length
            };
          }
        }
        break;

      case 7: // Section rewrite (tracked as large replace)
        if (i > 20 && i % 30 === 0) {
          const sections = Object.keys(evolutionStrategies.sectionRewrites);
          const sectionToRewrite = sections[Math.floor(i / 60) % sections.length];
          const rewrites = evolutionStrategies.sectionRewrites[sectionToRewrite];

          if (rewriteIndices[sectionToRewrite] < rewrites.length) {
            const oldText = rewriteIndices[sectionToRewrite] === 0
              ? baseToS[sectionToRewrite]
              : rewrites[rewriteIndices[sectionToRewrite] - 1];
            const newText = rewrites[rewriteIndices[sectionToRewrite]];
            const position = newState.indexOf(oldText);

            if (position !== -1) {
              newState = newState.replace(oldText, newText);
              rewriteIndices[sectionToRewrite]++;

              change = {
                type: 'replace',
                user: 'Compliance', // Compliance rewrites sections
                oldText: oldText,
                newText: newText,
                position: position
              };
            }
          }
        }
        break;

      case 8: // Add contradiction
        if (i > 100 && i % 50 === 8) {
          const contradiction = evolutionStrategies.contradictions[
            Math.floor(i / 50) % evolutionStrategies.contradictions.length
          ];
          newState = newState + ' ' + contradiction;

          change = {
            type: 'add',
            user: 'Executive', // Executive adds contradictions
            text: contradiction,
            position: currentState.length
          };
        }
        break;
    }

    // Add the state with change information
    playbook.push({
      id: i,
      content: newState,
      change: change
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
