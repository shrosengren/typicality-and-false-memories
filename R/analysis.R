# =============================================================================
# Typicality and false memory: analysis script for the article
#
# Run from the folder that contains data/ and R/:
#     Rscript R/analysis.R
# The manuscript sources this file, so every number in it is computed here.
# Nothing is hard-coded in the text.
#
# Input   data/memexp/*.csv               one PsychoPy/Pavlovia file per session
#         data/participants.csv           de-identified Prolific demographics
#         data/stimuli.csv                Rosch (1975) norms for the 3 categories
#         data/recall_correction_list.csv manual spelling corrections (free recall)
# Output  objects in the workspace (see the list `res` at the end) and
#         output/*.csv with the tidy analysis data sets.
#
# This script replaces the analysis of the master's thesis on which the article
# is based; comments mark the places where it departs from the thesis analysis.
# =============================================================================

suppressPackageStartupMessages({
  library(tidyverse)
  library(lme4)
  library(stringdist)
})

set.seed(20250402)

# Settings --------------------------------------------------------------------

# Reaction times are measured from word onset (the keyboard clock is reset on
# the frame where the test word appears).
RT_ANTICIPATION   <- 0.300  # responses faster than this cannot reflect reading
RT_SPEEDER_CUTOFF <- 0.351  # thesis cut-off (3 SD below mean log RT), from onset
SPEEDER_MIN_FAST  <- 2      # participants with >= 2 such responses are excluded
THESIS_RT_WINDOW  <- c(0.5, 3.2)  # trial window the thesis actually applied

N_PERMUTATIONS <- 10000

ctrl <- glmerControl(optimizer = "bobyqa", optCtrl = list(maxfun = 2e5))

# 1. Load ---------------------------------------------------------------------

files <- list.files("data/memexp", pattern = "\\.csv$", full.names = TRUE)
src <- map_dfr(files, ~ read_csv(.x, col_types = cols(.default = "c"),
                                 show_col_types = FALSE))

# Guard against the column-shift corruption that affected one file in the
# thesis archive: every file must parse to a participant id and 96 + 96 trials.
check <- src %>%
  group_by(participant) %>%
  summarise(n_study = sum(!is.na(stimulus_word)),
            n_test  = sum(!is.na(test_stimulus)),
            keys_ok = all(na.omit(key_recognition.keys) %in% c("1", "2", "3", "4")))
stopifnot(nrow(check) == length(files),
          all(check$n_study == 96), all(check$n_test == 96), all(check$keys_ok))

participants <- read_csv("data/participants.csv", show_col_types = FALSE,
                         col_types = cols(participant = "c", sex = "c"))
stopifnot(setequal(participants$participant, check$participant))

stimuli <- read_csv("data/stimuli.csv", show_col_types = FALSE) %>%
  rename(category = group, goe = gof_score, goe_rank = gof_rank) %>%
  mutate(item  = row_number(),
         goe_c = goe - 1)   # 0 = the best possible example of the category

# 2. Trial-level tables -------------------------------------------------------

study <- src %>%
  filter(!is.na(stimulus_word)) %>%
  transmute(participant, category = stimulus_group, word = stimulus_word,
            list_position = as.integer(group_trial_idx) + 1L,
            serial_position = as.integer(study_trial_idx) + 1L) %>%
  left_join(stimuli %>% select(word, category, item), by = c("word", "category"))
stopifnot(!anyNA(study$item))

recog_all <- src %>%
  filter(!is.na(test_stimulus)) %>%
  transmute(participant,
            word       = test_stimulus,
            studied    = is_lure == "0",
            key        = as.integer(key_recognition.keys),
            old        = as.integer(key >= 3),        # 3/4 = "old", 1/2 = "new"
            confident  = as.integer(key %in% c(1, 4)),
            correct    = as.integer(recognition_correct),
            rt         = as.numeric(key_recognition.rt),
            trial      = as.integer(test_trial_idx) + 1L) %>%
  left_join(stimuli %>% select(word, category, item, goe, goe_c), by = "word") %>%
  left_join(participants %>% select(participant, wave), by = "participant")
stopifnot(!anyNA(recog_all$item),
          all(recog_all$correct == as.integer(recog_all$old == recog_all$studied)))

# Every test item must be either a studied word or a never-studied word.
stopifnot(nrow(anti_join(filter(recog_all, studied), study,
                         by = c("participant", "item"))) == 0,
          nrow(semi_join(filter(recog_all, !studied), study,
                         by = c("participant", "item"))) == 0)

# 3. Participant-level quality control -----------------------------------------

attention <- src %>%
  group_by(participant) %>%
  summarise(attention_pass = any(key_attention.keys == "[\"p\"]", na.rm = TRUE),
            duration_min = (max(as.numeric(reflectionsStrategy.started), na.rm = TRUE) -
                              min(as.numeric(welcome.stopped), na.rm = TRUE)) / 60,
            reflection = first(na.omit(textbox_reflectionStrategy.text)))

qc <- recog_all %>%
  group_by(participant, wave) %>%
  summarise(n_fast     = sum(rt < RT_SPEEDER_CUTOFF),
            median_rt  = median(rt),
            accuracy   = mean(correct),
            hit_rate   = mean(old[studied]),
            fa_rate    = mean(old[!studied]),
            keys_used  = n_distinct(key),
            .groups = "drop") %>%
  left_join(attention, by = "participant") %>%
  mutate(excluded = n_fast >= SPEEDER_MIN_FAST | !attention_pass)

# Participants whose post-experiment reflection shows that they suspected the
# study was about false memories (coded by reading all reflections; used only
# in a sensitivity analysis).
qc <- qc %>%
  mutate(aware = str_detect(str_to_lower(reflection),
                            "hallucinate|tricked|didn't see|false memor|weren't (shown|there)"))

keep <- qc %>% filter(!excluded) %>% pull(participant)

participants <- participants %>%
  left_join(qc %>% select(participant, excluded, aware, duration_min, accuracy,
                          median_rt), by = "participant")

# 4. Recognition data ---------------------------------------------------------

recog_all <- recog_all %>%
  mutate(included_participant = participant %in% keep,
         anticipation = rt < RT_ANTICIPATION,
         in_thesis_window = rt >= THESIS_RT_WINDOW[1] & rt <= THESIS_RT_WINDOW[2],
         type = factor(if_else(studied, "target", "lure"), levels = c("lure", "target")),
         studied_num = as.integer(studied))

recog <- recog_all %>% filter(included_participant, !anticipation)

# 5. Free recall: parse, match, classify --------------------------------------

normalize_word <- function(x) {
  x %>% str_to_lower() %>% str_replace_all("[^a-z]", "") %>% str_replace("s$", "")
}

corrections <- read_delim("data/recall_correction_list.csv", delim = ";",
                          escape_backslash = TRUE, show_col_types = FALSE,
                          quote = "\"") %>%
  filter(is_corrected) %>%
  distinct(recalled_word, corrected_string)

apply_corrections <- function(text) {
  for (i in seq_len(nrow(corrections))) {
    text <- str_replace_all(text, fixed(corrections$recalled_word[i]),
                            corrections$corrected_string[i])
  }
  text
}

recall_raw <- src %>%
  filter(!is.na(textbox_freeRecall.text)) %>%
  transmute(participant, category = stimulus_group,
            text = map_chr(textbox_freeRecall.text, apply_corrections)) %>%
  mutate(response = str_split(text, ",")) %>%
  select(-text) %>%
  unnest(response) %>%
  mutate(response = str_squish(str_replace_all(response, " ", " ")),
         response_norm = normalize_word(response)) %>%
  filter(str_length(response_norm) > 1) %>%
  # one row per distinct response within a participant's list (the thesis
  # de-duplicated before normalising, so "bean, beans" counted as two hits)
  distinct(participant, category, response_norm, .keep_all = TRUE)

stim_norm <- stimuli %>% mutate(word_norm = normalize_word(word))
stopifnot(!any(duplicated(stim_norm$word_norm)))

# Stimuli that are within one edit of another stimulus of the same category
# (shirt/skirt, cape/cane, hat/bat ...) are never matched approximately.
confusable <- stim_norm %>%
  group_by(category) %>%
  group_modify(~ {
    d <- stringdistmatrix(.x$word_norm, .x$word_norm, method = "osa")
    diag(d) <- Inf
    tibble(word_norm = .x$word_norm[apply(d, 1, min) <= 1])
  }) %>%
  pull(word_norm)

match_response <- function(resp, cat) {
  cand <- stim_norm %>% filter(category == cat)
  exact <- cand$item[cand$word_norm == resp]
  if (length(exact) == 1) return(tibble(item = exact, match = "exact"))
  d <- stringdist(resp, cand$word_norm, method = "osa")
  hit <- which(d <= 1 & !(cand$word_norm %in% confusable))
  if (length(hit) == 1) return(tibble(item = cand$item[hit], match = "approximate"))
  tibble(item = NA_integer_, match = "none")
}

recall <- recall_raw %>%
  mutate(m = map2(response_norm, category, match_response)) %>%
  unnest(m) %>%
  left_join(study %>% transmute(participant, item, was_studied = TRUE),
            by = c("participant", "item")) %>%
  mutate(status = case_when(
    is.na(item)          ~ "non-normed intrusion",
    !is.na(was_studied)  ~ "hit",
    TRUE                 ~ "normed intrusion")) %>%
  # after approximate matching two spellings can map to the same item
  distinct(participant, category, item, response_norm, .keep_all = TRUE) %>%
  group_by(participant, category, item) %>%
  filter(is.na(item) | row_number() == 1) %>%
  ungroup() %>%
  select(-was_studied) %>%
  left_join(stimuli %>% select(item, word, goe), by = "item") %>%
  mutate(included_participant = participant %in% keep)

# A normed intrusion is "ambiguous" when it is a fragment of a compound the
# participant did study (e.g. recalling "turnip" after studying "turnip greens").
studied_words <- study %>%
  group_by(participant, category) %>%
  summarise(studied = list(word), .groups = "drop")
recall <- recall %>%
  left_join(studied_words, by = c("participant", "category")) %>%
  mutate(fragment = status == "normed intrusion" &
           map2_lgl(word, studied, ~ !is.na(.x) &&
                      any(str_detect(.y, fixed(str_remove(.x, "s$"))) & .y != .x))) %>%
  select(-studied)

# Participant x item table: every normed item of the three categories is either
# an opportunity for a hit (studied) or for an intrusion (not studied).
recall_items <- expand_grid(participant = check$participant, item = stimuli$item) %>%
  left_join(stimuli, by = "item") %>%
  left_join(study %>% select(participant, item, serial_position, list_position),
            by = c("participant", "item")) %>%
  mutate(studied = !is.na(serial_position)) %>%
  left_join(recall %>% filter(!is.na(item)) %>%
              transmute(participant, item, recalled = 1L, fragment),
            by = c("participant", "item")) %>%
  mutate(recalled = replace_na(recalled, 0L),
         fragment = replace_na(fragment, FALSE)) %>%
  left_join(participants %>% select(participant, wave, aware), by = "participant") %>%
  mutate(included_participant = participant %in% keep)

rc_hits <- recall_items %>% filter(included_participant, studied)
rc_intr <- recall_items %>% filter(included_participant, !studied)

# 6. Models ---------------------------------------------------------------------

tidy_fixed <- function(model) {
  s <- coef(summary(model))
  tibble(term = rownames(s), estimate = s[, 1], se = s[, 2], z = s[, 3], p = s[, 4]) %>%
    mutate(or = exp(estimate),
           or_low = exp(estimate - qnorm(.975) * se),
           or_high = exp(estimate + qnorm(.975) * se))
}

## 6a. Recognition ------------------------------------------------------------
# Outcome: an "old" response. The model is parameterised so that the two
# quantities of interest are coefficients: the GoE slope for lures (false
# alarms, H1a) and the GoE slope for targets (hits, veridical recognition). Items are a random factor
# because GoE is a property of items.

fit_recognition <- function(data, item_re = TRUE, extra = NULL) {
  rhs <- "0 + type + type:goe_c"
  if (!is.null(extra)) rhs <- paste(rhs, "+", extra)
  re <- "(1 + studied_num | participant)"
  if (item_re) re <- paste(re, "+ (1 | item)")
  glmer(as.formula(paste("old ~", rhs, "+", re)), data = data,
        family = binomial, control = ctrl)
}

m_rec <- fit_recognition(recog)

# Test of the typicality x study-status interaction (likelihood ratio)
m_rec_full  <- glmer(old ~ type * goe_c + (1 + studied_num | participant) + (1 | item),
                     data = recog, family = binomial, control = ctrl)
m_rec_noint <- update(m_rec_full, . ~ . - type:goe_c)
lrt_interaction <- anova(m_rec_noint, m_rec_full)

# Does the item random intercept matter? (the thesis concluded it did not)
m_rec_noitem <- fit_recognition(recog, item_re = FALSE)
lrt_item <- anova(m_rec_noitem, m_rec)

## 6b. Free recall ------------------------------------------------------------
# One Bernoulli observation per opportunity: a studied word can be recalled
# (veridical recall); a non-studied category member can intrude (H1b).

fit_recall <- function(data, extra = NULL) {
  rhs <- if (is.null(extra)) "goe_c" else paste("goe_c +", extra)
  glmer(as.formula(paste("recalled ~", rhs, "+ (1 | participant) + (1 | item)")),
        data = data, family = binomial, control = ctrl)
}

m_hit  <- fit_recall(rc_hits)
m_intr <- fit_recall(rc_intr)

## 6c. Free recall: GoE distributions compared with the Rosch (1975) baseline ---
# The thesis approach, kept: compare the mean GoE of the recalled words (hits)
# and of the normed intrusions with the GoE distribution of the stimulus set
# (Rosch, 1975, Table A1). Because studied items and lures were sampled at
# random, the GoE distribution of what a participant *could* recall equals the
# baseline distribution in expectation, so any systematic departure from the
# baseline indicates an effect of typicality.
#
# Corrected inference: the responses are not independent observations (they
# come from 51 participants and 165 words), so the null distribution is built by
# shuffling GoE scores among the *items* of each category, leaving every
# participant's study list and recall protocol untouched. This keeps all
# dependencies in the data and tests whether the observed mean GoE is
# unusual given which words happened to be recalled. A fixed number of
# permutations and a seed are used (lmPerm's early stopping is avoided).

perm_goe <- function(opps) {
  d <- opps %>%
    group_by(item, category, goe) %>%
    summarise(k = sum(recalled), .groups = "drop")
  stat <- function(g) sum(d$k * g) / sum(d$k)   # mean GoE of recalled words
  observed <- stat(d$goe)
  idx <- split(seq_len(nrow(d)), d$category)
  null <- replicate(N_PERMUTATIONS, {
    g <- d$goe
    for (i in idx) g[i] <- sample(g[i])
    stat(g)
  })
  list(observed = observed,
       baseline = mean(stimuli$goe),                  # Rosch (1975) distribution
       expected = with(opps, mean(goe)),              # mean GoE of the opportunities
       null_mean = mean(null), null_sd = sd(null),
       diff = observed - mean(stimuli$goe),
       p = (sum(abs(null - mean(null)) >= abs(observed - mean(null))) + 1) /
         (N_PERMUTATIONS + 1),
       n_events = sum(d$k), n_items = sum(d$k > 0), null = null)
}

perm_intrusion <- perm_goe(rc_intr)
perm_hit       <- perm_goe(rc_hits)
perm_intrusion_nofrag <- perm_goe(rc_intr %>% mutate(recalled = recalled * !fragment))

## 6d. Confirmatory tests, Holm-corrected ---------------------------------------
# One hypothesis (H1): typicality predicts false memory. Three tests bear on it
# and are corrected together with the Holm method:
#   H1a  false recognition: GoE slope for lures (GLMM)
#   H1b  false recall: GoE of normed intrusions vs. baseline (permutation)
#   bias lures vs. targets: does the GoE slope differ (likelihood ratio)?
#        If typicality only made participants call typical words "old",
#        the two slopes would be equal.
# Veridical memory (GoE slope for targets; hits vs. baseline) is estimated and
# not included in the correction: a significant effect there would count
# against H1, and correcting for it would make H1 harder to falsify. The
# per-opportunity GLMMs of recall (m_intr, m_hit) are a complementary analysis.

perm_row <- function(pr, h, label) tibble(
  hypothesis = h, test = label, estimate = pr$diff, se = NA_real_, z = NA_real_,
  p = pr$p, or = NA_real_, or_low = NA_real_, or_high = NA_real_)

lrt_row <- tibble(
  hypothesis = "bias", test = "Lures vs. targets (GoE slopes differ)",
  estimate = NA_real_, se = NA_real_, z = NA_real_,
  p = lrt_interaction[["Pr(>Chisq)"]][2],
  or = NA_real_, or_low = NA_real_, or_high = NA_real_)

confirmatory <- bind_rows(
  tidy_fixed(m_rec) %>% filter(term == "typelure:goe_c") %>% mutate(hypothesis = "H1a", test = "False recognition (lures)"),
  perm_row(perm_intrusion, "H1b", "False recall (intrusions vs. baseline)"),
  lrt_row
) %>%
  mutate(p_holm = p.adjust(p, method = "holm")) %>%
  select(hypothesis, test, estimate, se, z, p, p_holm, or, or_low, or_high)

veridical <- bind_rows(
  tidy_fixed(m_rec) %>% filter(term == "typetarget:goe_c") %>% mutate(hypothesis = "veridical_recognition", test = "Veridical recognition (targets)"),
  perm_row(perm_hit, "veridical_recall", "Veridical recall (hits vs. baseline)")
) %>%
  select(hypothesis, test, estimate, se, z, p, or, or_low, or_high)


recall_glmm <- bind_rows(
  tidy_fixed(m_intr) %>% filter(term == "goe_c") %>% mutate(outcome = "intrusions"),
  tidy_fixed(m_hit)  %>% filter(term == "goe_c") %>% mutate(outcome = "hits"))

# Data for the recall-distribution figure (thesis Figure): GoE of every hit and
# normed intrusion, and the stimulus baseline.
recall_dist <- bind_rows(
  rc_hits %>% filter(recalled == 1) %>% transmute(group = "Hits", goe),
  rc_intr %>% filter(recalled == 1) %>% transmute(group = "Intrusions", goe),
  stimuli %>% transmute(group = "Baseline", goe)) %>%
  mutate(group = factor(group, c("Baseline", "Hits", "Intrusions")))

# 7. Sensitivity analyses -------------------------------------------------------

slopes <- function(model, label, n) {
  tidy_fixed(model) %>% filter(str_detect(term, "goe_c$")) %>%
    mutate(analysis = label, n_participants = n)
}

n_of <- function(d) n_distinct(d$participant)

recog_z <- recog %>% group_by(category) %>%
  mutate(goe_c = as.numeric(scale(goe))) %>% ungroup()

sens_recognition <- list(
  "Primary model"                                  = recog,
  "Wave 1 only (thesis sample)"                    = filter(recog, wave == 1),
  "Wave 2 only"                                    = filter(recog, wave == 2),
  "No participant exclusions"                      = filter(recog_all, !anticipation),
  "Thesis response-time window (0.5-3.2 s)"        = filter(recog, in_thesis_window),
  "Excluding participants who suspected the aim"   = filter(recog, !participant %in% qc$participant[qc$aware]),
  "GoE standardised within category"               = recog_z
) %>%
  imap_dfr(~ slopes(fit_recognition(.x), .y, n_of(.x))) %>%
  bind_rows(
    slopes(fit_recognition(recog, extra = "category"), "Category as covariate", n_of(recog)),
    slopes(fit_recognition(recog, extra = "factor(wave)"), "Wave as covariate", n_of(recog)),
    slopes(m_rec_noitem, "No item random effect (thesis specification)", n_of(recog))
  ) %>%
  mutate(outcome = if_else(str_detect(term, "lure"), "False alarms (lures)", "Hits (targets)"))

rc_z <- function(d) d %>% group_by(category) %>%
  mutate(goe_c = (goe - mean(stimuli$goe[stimuli$category == category[1]])) /
           sd(stimuli$goe[stimuli$category == category[1]])) %>% ungroup()

sens_recall_one <- function(d, outcome) {
  list(
    "Primary model"                                = d,
    "Wave 1 only (thesis sample)"                  = filter(d, wave == 1),
    "Wave 2 only"                                  = filter(d, wave == 2),
    "No participant exclusions"                    = filter(recall_items, studied == d$studied[1]),
    "Excluding participants who suspected the aim" = filter(d, !aware),
    "GoE standardised within category"             = rc_z(d)
  ) %>%
    imap_dfr(~ slopes(fit_recall(.x), .y, n_of(.x))) %>%
    bind_rows(slopes(fit_recall(d, extra = "category"), "Category as covariate", n_of(d)),
              slopes(fit_recall(d, extra = "factor(wave)"), "Wave as covariate", n_of(d))) %>%
    mutate(outcome = outcome)
}

sens_recall <- bind_rows(
  sens_recall_one(rc_intr, "Intrusions (non-studied items)"),
  slopes(fit_recall(filter(rc_intr, !fragment)), "Excluding compound-fragment intrusions",
         n_of(rc_intr)) %>% mutate(outcome = "Intrusions (non-studied items)"),
  sens_recall_one(rc_hits, "Hits (studied items)"),
  slopes(fit_recall(rc_hits, extra = "scale(serial_position) + I(scale(serial_position)^2)"),
         "Serial position as covariate", n_of(rc_hits)) %>%
    mutate(outcome = "Hits (studied items)")
)

# 8. Model predictions for the figures ------------------------------------------

# Predictions are population-averaged: the fixed-effect prediction on the logit
# scale is integrated numerically over the (normal) random effects with total
# variance s2. Predictions for a "typical" participant and item (random
# effects = 0) would lie well below the observed intrusion rates, because the
# outcome is rare and the random-effect variance is large.
.z <- qnorm(ppoints(401))
marginal_p <- function(eta, s2) {
  s2 <- rep_len(s2, length(eta))
  map2_dbl(eta, s2, ~ mean(plogis(.x + sqrt(.y) * .z)))
}

re_var <- function(model) {
  vc <- VarCorr(model)
  item <- as.numeric(vc$item[1, 1])
  P <- vc$participant
  if (nrow(P) == 1) return(c(all = item + P[1, 1]))
  c(lure = item + P[1, 1], target = item + P[1, 1] + P[2, 2] + 2 * P[1, 2])
}

predict_fixed <- function(model, newdata, formula, s2) {
  X <- model.matrix(formula, newdata)
  beta <- fixef(model)[colnames(X)]
  eta <- as.numeric(X %*% beta)
  se <- sqrt(diag(X %*% as.matrix(vcov(model))[colnames(X), colnames(X)] %*% t(X)))
  newdata %>% mutate(fit = marginal_p(eta, s2), low = marginal_p(eta - 1.96 * se, s2),
                     high = marginal_p(eta + 1.96 * se, s2))
}

grid <- expand_grid(goe = seq(1, 6.25, length.out = 60),
                    type = factor(c("lure", "target"), levels = c("lure", "target"))) %>%
  mutate(goe_c = goe - 1)
s2_rec <- re_var(m_rec)
pred_rec  <- predict_fixed(m_rec, grid, ~ 0 + type + type:goe_c,
                           s2 = s2_rec[as.character(grid$type)])
grid1 <- tibble(goe = seq(1, 6.25, length.out = 60), goe_c = goe - 1)
pred_hit  <- predict_fixed(m_hit,  grid1, ~ goe_c, s2 = re_var(m_hit))
pred_intr <- predict_fixed(m_intr, grid1, ~ goe_c, s2 = re_var(m_intr))

# Observed proportions in typicality bins (for plotting only)
bin_breaks <- c(1, 1.5, 2, 2.5, 3, 4, 5, 6.3)
bin_obs <- function(d, y, by = NULL) {
  d %>%
    mutate(bin = cut(goe, bin_breaks, include.lowest = TRUE)) %>%
    group_by(across(all_of(c(by, "bin")))) %>%
    summarise(goe = mean(goe), p = mean(.data[[y]]), n = n(), .groups = "drop")
}
obs_rec  <- bin_obs(recog, "old", "type")
obs_hit  <- bin_obs(rc_hits, "recalled")
obs_intr <- bin_obs(rc_intr, "recalled")

# 9. Descriptives ---------------------------------------------------------------

desc_participants <- participants %>%
  filter(!excluded) %>%
  summarise(n = n(), n_wave1 = sum(wave == 1), n_wave2 = sum(wave == 2),
            age_mean = mean(age), age_sd = sd(age), age_min = min(age), age_max = max(age),
            n_female = sum(sex == "Female"), n_male = sum(sex == "Male"),
            n_other = sum(!sex %in% c("Female", "Male")),
            duration_mean = mean(duration_min), duration_sd = sd(duration_min),
            approvals_median = median(total_approvals))

desc_recognition <- recog %>%
  group_by(participant) %>%
  summarise(hit = mean(old[studied]), fa = mean(old[!studied]), .groups = "drop") %>%
  mutate(dprime = qnorm(pmin(pmax(hit, 1 / 96), 95 / 96)) -
           qnorm(pmin(pmax(fa, 1 / 96), 95 / 96))) %>%
  summarise(across(c(hit, fa, dprime), list(mean = mean, sd = sd)))

recall_inc <- recall %>% filter(included_participant)
desc_recall <- list(
  n_responses   = nrow(recall_inc),
  n_hits        = sum(recall_inc$status == "hit"),
  n_normed      = sum(recall_inc$status == "normed intrusion"),
  n_nonnormed   = sum(recall_inc$status == "non-normed intrusion"),
  n_fragment    = sum(recall_inc$fragment),
  hits_per_participant = rc_hits %>% group_by(participant) %>%
    summarise(k = sum(recalled)) %>% summarise(m = mean(k), sd = sd(k)),
  p_hit         = mean(rc_hits$recalled),
  p_intrusion   = mean(rc_intr$recalled),
  n_opportunities_intrusion = nrow(rc_intr),
  n_participants_intruding = recall_inc %>% filter(status != "hit") %>%
    summarise(n = n_distinct(participant)) %>% pull(n),
  n_participants_normed = recall_inc %>% filter(status == "normed intrusion") %>%
    summarise(n = n_distinct(participant)) %>% pull(n),
  goe_mean_intrusions = mean(recall_inc$goe[recall_inc$status == "normed intrusion"]),
  goe_mean_hits = mean(recall_inc$goe[recall_inc$status == "hit"]),
  goe_mean_stimuli = mean(stimuli$goe)
)

tbl_normed_intrusions <- recall_inc %>%
  filter(status == "normed intrusion") %>%
  count(category, word, goe, name = "n") %>%
  arrange(category, goe)

tbl_nonnormed_intrusions <- recall_inc %>%
  filter(status == "non-normed intrusion") %>%
  count(category, response_norm, name = "n") %>%
  arrange(desc(n), category, response_norm)

tbl_stimuli <- stimuli %>%
  group_by(category) %>%
  summarise(n = n(), mean = mean(goe), sd = sd(goe), min = min(goe), max = max(goe))

# 10. Collect and export ----------------------------------------------------------

res <- list(
  qc = qc, n_sessions = nrow(qc), n_excluded = sum(qc$excluded),
  n = length(keep), desc_participants = desc_participants,
  n_trials_total = sum(recog_all$included_participant),
  n_trials = nrow(recog), n_anticipations = sum(recog_all$included_participant & recog_all$anticipation),
  desc_recognition = desc_recognition, desc_recall = desc_recall,
  confirmatory = confirmatory, veridical = veridical,
  lrt_interaction = lrt_interaction, lrt_item = lrt_item,
  perm_intrusion = perm_intrusion, perm_hit = perm_hit,
  perm_intrusion_nofrag = perm_intrusion_nofrag, recall_glmm = recall_glmm,
  sens_recognition = sens_recognition, sens_recall = sens_recall
)

dir.create("output", showWarnings = FALSE)
write_csv(recog_all, "output/recognition_trials.csv")
write_csv(recall_items, "output/recall_opportunities.csv")
write_csv(recall, "output/recall_responses.csv")
write_csv(confirmatory, "output/confirmatory_tests.csv")
write_csv(veridical, "output/veridical_memory_estimates.csv")
write_csv(bind_rows(sens_recognition, sens_recall), "output/sensitivity_analyses.csv")
write_csv(qc %>% select(-reflection), "output/participant_quality_checks.csv")
