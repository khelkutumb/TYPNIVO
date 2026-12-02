# Typnivo exam question bank — quality review

**Review scope:** `src/lib/exam.ts`, `src/pages/ExamPracticePage.tsx`, and the associated tests.

## Inventory

The bank currently contains **180 original practice questions**:

| Grade band | Subjects | Questions per subject | Total |
|---|---:|---:|---:|
| Classes 6–8 | 5 | 12 | 60 |
| Classes 9–10 | 5 | 12 | 60 |
| Classes 11–12 | 5 | 12 | 60 |
| **Total** | **15 subject/band pools** | **12** | **180** |

The five subjects are Mathematics, Science, English, Social Studies, and Computer. Each pool has eight foundation/easy questions, two medium questions, and two hard questions (where no explicit difficulty is supplied, the code treats the question as easy).

## Automated checks

The Vitest suite checks:

- The required 12-question distribution for every subject and grade band.
- Difficulty distribution and paper sizes.
- Unique question IDs and unique question stems within each subject/band pool.
- Unique options for each question.
- Valid answer indices and non-empty explanations and revision suggestions.
- Seeded paper generation, including mixed-paper coverage across all five subjects.

## Corrections made during this review

A Classes 6–8 Social Studies question repeated the same village-level Gram Panchayat concept already tested elsewhere in that pool. It was replaced with a question about the elected urban local body that generally governs a smaller town (Municipal Council).

The exam setup previously offered individual Classes 6–12 even though the bank maps questions to three shared grade bands. The selector now asks users to choose the actual bank band (Classes 6–8, 9–10, or 11–12). Question-count presets now include the smaller four-, six-, and eight-question sizes that are available for a single-subject paper.

## Provenance and what this review does not claim

These are **original Typnivo practice questions**. They are not copied from Google search results, NCERT textbook exercises, CBSE papers, or official past papers. The NCERT textbook catalogue and ePathshala links shown in the app are study references for users; they are **not per-question citations or evidence that each item has been matched to a particular textbook chapter**.

This review confirms the bank's structure and checks its internal answer/option data. It does not certify complete curriculum alignment for every board, state, textbook edition, or 2026–27 syllabus. A future source-backed content release should attach a board, grade, textbook, chapter/learning outcome, source URL and review date to each question before describing it as syllabus-verified or textbook-sourced.


## Current curriculum warning (2026–27)

NCERT has published a revised Grade 9 syllabus for the 2026–27 academic session, including Science, Mathematics and Social Science in the Secondary Stage, Phase I Part 2 syllabus. The current Typnivo bank still combines Classes 9 and 10 into one shared pool and has not been mapped question-by-question to that revised Grade 9 syllabus. It should therefore be treated as general practice, not a certified Grade 9/10 board-aligned mock paper.

- NCERT Grade 9 syllabus (2026–27), Science, Mathematics and Social Science: https://ncert.nic.in/pdf/announcement/Syllabus_Secondary_Stage_Phase_I_Grade_9_Part_2.pdf
- NCERT syllabus landing page: https://ncert.nic.in/syllabus_nep.php?ln=en

NCERT's online textbook portal states that its textbooks are copyrighted: downloads may be used as textbooks or for reference, but republication or redistribution of textbook copies is prohibited. The appropriate path for Typnivo is to write original questions, map each to a source textbook/chapter/learning outcome, and link learners to the official source rather than reproducing textbook pages or exercises wholesale. See the NCERT online textbook portal: https://ncert.nic.in/textbook.php.

## Official study references

- NCERT online textbook catalogue: https://ncert.nic.in/textbook.php
- NCERT online textbooks: https://ncert.nic.in/division/pd/online-textbook.php?ln=en
- ePathshala (NCERT/CIET): https://epathshala.ncert.gov.in/epathshala.php

Use the current textbook and syllabus for the learner's own board and academic year when selecting study material.
