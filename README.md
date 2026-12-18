# Typicality and False Memories — data, experiment, and analysis code

Data, experiment, and analysis code for the article *Typicality Predicts False Memories: Prototype Structure, Conceptual Spaces, and Associative Memory Illusions* (Högborg Rosengren & Gärdenfors, in preparation). The study is based on the first author's master's thesis at Lund University (2025).

Participants (U.S. residents recruited through Prolific) studied 32 randomly sampled members of each of three categories (birds, clothing, vegetables) for which Rosch (1975) reported Goodness-of-Example (GoE) norms. They recalled each list, then completed a recognition test of 96 words: 48 studied targets and 48 non-studied lures. Each word was shown for 2 s and spoken at the same time. Recognition responses used a four-point scale (1 = sure new, 2 = probably new, 3 = probably old, 4 = sure old). Data were collected in two waves (April and June 2025). The second wave added one sentence to the recognition instructions, asking participants to respond quickly without compromising accuracy.

## De-identification

Participants are coded `P01`–`P53` in order of participation. The codes are not derived from Prolific IDs. Prolific participant, study, and session IDs have been removed, and timestamps are reduced to the date. The free-text answers were read through and contain no identifying information.

## Files

| Path | Contents |
|---|---|
| `data/memexp/memexp_pNN.csv` | One raw PsychoPy (Pavlovia) output file per session, 53 sessions. One row per routine or trial; empty cells where a column does not apply. |
| `data/participants.csv` | One row per participant: demographics and Prolific metadata. |
| `data/stimuli.csv` | The stimulus set: the GoE norms of Rosch (1975, Table A1) for the three categories. |
| `data/recall_correction_list.csv` | Manual spelling corrections applied to free-recall responses (semicolon-separated). |
| `experiment/` | The PsychoPy experiment as run on Pavlovia: Builder file, PsychoJS scripts, stimulus list, and audio. See *Experiment* below. |
| `R/analysis.R` | The complete analysis: data processing, exclusions, the confirmatory tests, and the robustness checks reported in the article. |

## Reproducing the analysis

From the repository root:

```bash
Rscript R/analysis.R
```

The script needs R with the packages `tidyverse`, `lme4`, and `stringdist`. The article's results were computed with R 4.5.2, tidyverse 2.0.0, lme4 1.1.37, and stringdist 0.9.15. The run takes about a minute. The permutation tests use a fixed seed, so the results are exact. The script writes tidy trial-level data sets and the result tables to `output/` (not tracked). The confirmatory tests (three tests of the main hypothesis, Holm-corrected) are in `output/confirmatory_tests.csv`, the estimates for veridical memory in `output/veridical_memory_estimates.csv`, and the robustness checks in `output/sensitivity_analyses.csv`.

## Experiment

The experiment was built in PsychoPy 2024.2.4 and run online on Pavlovia, with participants recruited through Prolific.

| Path | Contents |
|---|---|
| `experiment/mem_exp_v1c.psyexp` | The PsychoPy Builder file. |
| `experiment/mem_exp_v1c.js`, `experiment/mem_exp_v1c-legacy-browsers.js`, `experiment/index.html` | The PsychoJS export that ran in participants' browsers. |
| `experiment/stimuli.csv` | Stimulus list read by the experiment. |
| `experiment/audio/` | Spoken versions of all stimulus words and the audio-check instruction, generated with Amazon Polly (U.S. English voice *Joanna*). |

To run it locally, open `mem_exp_v1c.psyexp` in PsychoPy 2024.2.4 and run it in the browser. You can also download PsychoJS 2024.2.4 from the [PsychoJS releases](https://github.com/psychopy/psychojs/releases) into `experiment/lib/` and serve the folder. The library is not included here.

Changes from the version that was run:

- The Prolific completion codes are replaced with `REDACTED`. Nothing else has been changed.
- The files are the version used in the second wave. The first wave differed only in the recognition instructions, which in the second wave end with the added sentence "Respond as quickly as possible without compromising the accuracy of your judgment."
- During the first wave, after the ten sessions of 2 April 2025, the following details were changed: the estimated duration in the consent text, the wording of the audio check, a screen shown when the audio check fails, confirming the age entry with the Return key, and the font size of the consent text. None of these affect the memory task.

## Codebook

### `data/participants.csv`

| Column | Description |
|---|---|
| `participant` | Participant code (`P01`–`P53`). |
| `wave` | Data-collection wave: 1 = April 2025, 2 = June 2025. |
| `session_date` | Date of the session. |
| `age` | Age in years (Prolific). |
| `sex` | Sex (Prolific): Female, Male, or Prefer not to say. |
| `total_approvals` | Number of Prolific studies the participant had completed and had approved. |
| `prolific_time_taken_s` | Time taken according to Prolific, in seconds. |

### `data/stimuli.csv`

| Column | Description |
|---|---|
| `group` | Category: `bird`, `clothing`, or `vegetable`. |
| `word` | Category member, as presented. |
| `gof_rank` | Rank within the category (1 = most typical). |
| `gof_score` | Mean Goodness-of-Example rating from Rosch (1975), 1 (very good example) to 7 (very poor example or not a member). Lower is more typical. |

### `data/recall_correction_list.csv`

| Column | Description |
|---|---|
| `stimulus_group` | Category of the list being recalled. |
| `is_corrected` | Whether a correction is applied. |
| `corrected_string` | The text that replaces `recalled_word`. |
| `recalled_word` | The text as typed by the participant. |

### `data/memexp/memexp_pNN.csv` — main columns

PsychoPy writes many bookkeeping columns: `*.started` and `*.stopped` are onset and offset times in seconds from experiment start, and `*.thisN`, `*.thisIndex` and similar are loop counters. The columns needed to score the experiment are listed below.

| Column | Description |
|---|---|
| `participant` | Participant code. |
| `date` | Session date. |
| `stimulus_group` | Category of the current study list (study and recall rows). |
| `group_trial_idx` | Position of the list in the session (0–2). |
| `stimulus_word` | Word presented in the study phase. |
| `study_trial_idx` | Serial position of the word within its list (0–31). |
| `study_gof_score`, `study_gof_rank` | GoE score and rank of the studied word. |
| `textbox_freeRecall.text` | Free-recall response for the list, as typed. |
| `test_stimulus` | Word presented in the recognition test. |
| `test_stimulus_group` | Category of the test word. |
| `test_trial_idx` | Position in the recognition test (0–95). |
| `is_lure` | 1 = non-studied lure, 0 = studied target. |
| `key_recognition.keys` | Recognition response, 1–4 (1 = sure new … 4 = sure old). |
| `key_recognition.rt` | Recognition response time in seconds, measured from word onset. |
| `recognition_correct` | 1 if the response (3–4 = old, 1–2 = new) was correct. |
| `key_attention.keys` | Response to the attention check (`p` = pass). |
| `textbox_age.text` | Age as typed in the experiment. |
| `textbox_reflectionStrategy.text` | Free text: what the participant thought the experiment was about, and any strategy used. |
| `textbox_reflectionOther.text` | Other comments. |

## Exclusions used in the article

Participants were excluded if two or more recognition responses were faster than 351 ms after word onset. That cut-off is three standard deviations below the mean log response time in the first wave. Two participants were excluded, leaving 51. One recognition trial faster than 300 ms was removed as an anticipation.

## Reference

Rosch, E. (1975). Cognitive representations of semantic categories. *Journal of Experimental Psychology: General, 104*(3), 192–233. https://doi.org/10.1037/0096-3445.104.3.192

## License

The data, materials, and code are released under the [Creative Commons Attribution 4.0 International license](LICENSE) (CC BY 4.0). If you use them, please cite the article. The GoE norms in `stimuli.csv` are from Rosch (1975) and should be cited to that source.
