/******************** 
 * Mem_Exp_V1C *
 ********************/


// store info about the experiment session:
let expName = 'mem_exp_v1c';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'study_id': 'mem_exp_v1c',
    'session': '1',
};

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('black'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(consentRoutineBegin());
flowScheduler.add(consentRoutineEachFrame());
flowScheduler.add(consentRoutineEnd());
flowScheduler.add(demographicCheckRoutineBegin());
flowScheduler.add(demographicCheckRoutineEachFrame());
flowScheduler.add(demographicCheckRoutineEnd());
flowScheduler.add(comprehensionCheckRoutineBegin());
flowScheduler.add(comprehensionCheckRoutineEachFrame());
flowScheduler.add(comprehensionCheckRoutineEnd());
flowScheduler.add(ageRoutineBegin());
flowScheduler.add(ageRoutineEachFrame());
flowScheduler.add(ageRoutineEnd());
const loop_audioCheckLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(loop_audioCheckLoopBegin(loop_audioCheckLoopScheduler));
flowScheduler.add(loop_audioCheckLoopScheduler);
flowScheduler.add(loop_audioCheckLoopEnd);


flowScheduler.add(failedCheckRoutineBegin());
flowScheduler.add(failedCheckRoutineEachFrame());
flowScheduler.add(failedCheckRoutineEnd());
flowScheduler.add(experimentInstructionsRoutineBegin());
flowScheduler.add(experimentInstructionsRoutineEachFrame());
flowScheduler.add(experimentInstructionsRoutineEnd());
const group_trialLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(group_trialLoopBegin(group_trialLoopScheduler));
flowScheduler.add(group_trialLoopScheduler);
flowScheduler.add(group_trialLoopEnd);








flowScheduler.add(recognitionInstructionsRoutineBegin());
flowScheduler.add(recognitionInstructionsRoutineEachFrame());
flowScheduler.add(recognitionInstructionsRoutineEnd());
const test_trialLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(test_trialLoopBegin(test_trialLoopScheduler));
flowScheduler.add(test_trialLoopScheduler);
flowScheduler.add(test_trialLoopEnd);


flowScheduler.add(attentionCheckRoutineBegin());
flowScheduler.add(attentionCheckRoutineEachFrame());
flowScheduler.add(attentionCheckRoutineEnd());
flowScheduler.add(reflectionsStrategyRoutineBegin());
flowScheduler.add(reflectionsStrategyRoutineEachFrame());
flowScheduler.add(reflectionsStrategyRoutineEnd());
flowScheduler.add(reflectionsOtherRoutineBegin());
flowScheduler.add(reflectionsOtherRoutineEachFrame());
flowScheduler.add(reflectionsOtherRoutineEnd());
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(endScreenRoutineBegin());
flowScheduler.add(endScreenRoutineEachFrame());
flowScheduler.add(endScreenRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your participation!', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your participation!', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'audio/audiotest.mp3', 'path': 'audio/audiotest.mp3'},
    {'name': 'audio/albatross.mp3', 'path': 'audio/albatross.mp3'},
    {'name': 'audio/apron.mp3', 'path': 'audio/apron.mp3'},
    {'name': 'audio/artichokes.mp3', 'path': 'audio/artichokes.mp3'},
    {'name': 'audio/asparagus.mp3', 'path': 'audio/asparagus.mp3'},
    {'name': 'audio/audiotest.mp3', 'path': 'audio/audiotest.mp3'},
    {'name': 'audio/avocado.mp3', 'path': 'audio/avocado.mp3'},
    {'name': 'audio/baked beans.mp3', 'path': 'audio/baked beans.mp3'},
    {'name': 'audio/bat.mp3', 'path': 'audio/bat.mp3'},
    {'name': 'audio/bathing suit.mp3', 'path': 'audio/bathing suit.mp3'},
    {'name': 'audio/bathrobe.mp3', 'path': 'audio/bathrobe.mp3'},
    {'name': 'audio/bean.mp3', 'path': 'audio/bean.mp3'},
    {'name': 'audio/beets.mp3', 'path': 'audio/beets.mp3'},
    {'name': 'audio/belt.mp3', 'path': 'audio/belt.mp3'},
    {'name': 'audio/blackbird.mp3', 'path': 'audio/blackbird.mp3'},
    {'name': 'audio/blackeyed peas.mp3', 'path': 'audio/blackeyed peas.mp3'},
    {'name': 'audio/blouse.mp3', 'path': 'audio/blouse.mp3'},
    {'name': 'audio/bluebird.mp3', 'path': 'audio/bluebird.mp3'},
    {'name': 'audio/bluejay.mp3', 'path': 'audio/bluejay.mp3'},
    {'name': 'audio/boots.mp3', 'path': 'audio/boots.mp3'},
    {'name': 'audio/bra.mp3', 'path': 'audio/bra.mp3'},
    {'name': 'audio/bracelet.mp3', 'path': 'audio/bracelet.mp3'},
    {'name': 'audio/broccoli.mp3', 'path': 'audio/broccoli.mp3'},
    {'name': 'audio/brussels sprouts.mp3', 'path': 'audio/brussels sprouts.mp3'},
    {'name': 'audio/buzzard.mp3', 'path': 'audio/buzzard.mp3'},
    {'name': 'audio/canary.mp3', 'path': 'audio/canary.mp3'},
    {'name': 'audio/cane.mp3', 'path': 'audio/cane.mp3'},
    {'name': 'audio/cape.mp3', 'path': 'audio/cape.mp3'},
    {'name': 'audio/cardinal.mp3', 'path': 'audio/cardinal.mp3'},
    {'name': 'audio/carrot.mp3', 'path': 'audio/carrot.mp3'},
    {'name': 'audio/catbird.mp3', 'path': 'audio/catbird.mp3'},
    {'name': 'audio/cauliflower.mp3', 'path': 'audio/cauliflower.mp3'},
    {'name': 'audio/celery.mp3', 'path': 'audio/celery.mp3'},
    {'name': 'audio/chicken.mp3', 'path': 'audio/chicken.mp3'},
    {'name': 'audio/coat.mp3', 'path': 'audio/coat.mp3'},
    {'name': 'audio/collard.mp3', 'path': 'audio/collard.mp3'},
    {'name': 'audio/condor.mp3', 'path': 'audio/condor.mp3'},
    {'name': 'audio/corn.mp3', 'path': 'audio/corn.mp3'},
    {'name': 'audio/crane.mp3', 'path': 'audio/crane.mp3'},
    {'name': 'audio/crow.mp3', 'path': 'audio/crow.mp3'},
    {'name': 'audio/cucumber.mp3', 'path': 'audio/cucumber.mp3'},
    {'name': 'audio/cuff links.mp3', 'path': 'audio/cuff links.mp3'},
    {'name': 'audio/dandelion.mp3', 'path': 'audio/dandelion.mp3'},
    {'name': 'audio/dove.mp3', 'path': 'audio/dove.mp3'},
    {'name': 'audio/dress.mp3', 'path': 'audio/dress.mp3'},
    {'name': 'audio/duck.mp3', 'path': 'audio/duck.mp3'},
    {'name': 'audio/eagle.mp3', 'path': 'audio/eagle.mp3'},
    {'name': 'audio/earmuffs.mp3', 'path': 'audio/earmuffs.mp3'},
    {'name': 'audio/earrings.mp3', 'path': 'audio/earrings.mp3'},
    {'name': 'audio/eggplant.mp3', 'path': 'audio/eggplant.mp3'},
    {'name': 'audio/egret.mp3', 'path': 'audio/egret.mp3'},
    {'name': 'audio/emu.mp3', 'path': 'audio/emu.mp3'},
    {'name': 'audio/endive.mp3', 'path': 'audio/endive.mp3'},
    {'name': 'audio/escarole.mp3', 'path': 'audio/escarole.mp3'},
    {'name': 'audio/falcon.mp3', 'path': 'audio/falcon.mp3'},
    {'name': 'audio/finch.mp3', 'path': 'audio/finch.mp3'},
    {'name': 'audio/flamingo.mp3', 'path': 'audio/flamingo.mp3'},
    {'name': 'audio/garlic.mp3', 'path': 'audio/garlic.mp3'},
    {'name': 'audio/geese.mp3', 'path': 'audio/geese.mp3'},
    {'name': 'audio/girdle.mp3', 'path': 'audio/girdle.mp3'},
    {'name': 'audio/gloves.mp3', 'path': 'audio/gloves.mp3'},
    {'name': 'audio/goldfinch.mp3', 'path': 'audio/goldfinch.mp3'},
    {'name': 'audio/green beans.mp3', 'path': 'audio/green beans.mp3'},
    {'name': 'audio/green onion.mp3', 'path': 'audio/green onion.mp3'},
    {'name': 'audio/green peppers.mp3', 'path': 'audio/green peppers.mp3'},
    {'name': 'audio/greens.mp3', 'path': 'audio/greens.mp3'},
    {'name': 'audio/hairband.mp3', 'path': 'audio/hairband.mp3'},
    {'name': 'audio/handkerchief.mp3', 'path': 'audio/handkerchief.mp3'},
    {'name': 'audio/hat.mp3', 'path': 'audio/hat.mp3'},
    {'name': 'audio/hawk.mp3', 'path': 'audio/hawk.mp3'},
    {'name': 'audio/hummingbird.mp3', 'path': 'audio/hummingbird.mp3'},
    {'name': 'audio/jacket.mp3', 'path': 'audio/jacket.mp3'},
    {'name': 'audio/jumper.mp3', 'path': 'audio/jumper.mp3'},
    {'name': 'audio/kale.mp3', 'path': 'audio/kale.mp3'},
    {'name': 'audio/lark.mp3', 'path': 'audio/lark.mp3'},
    {'name': 'audio/leek.mp3', 'path': 'audio/leek.mp3'},
    {'name': 'audio/lettuce.mp3', 'path': 'audio/lettuce.mp3'},
    {'name': 'audio/lima beans.mp3', 'path': 'audio/lima beans.mp3'},
    {'name': 'audio/mittens.mp3', 'path': 'audio/mittens.mp3'},
    {'name': 'audio/mockingbird.mp3', 'path': 'audio/mockingbird.mp3'},
    {'name': 'audio/mushroom.mp3', 'path': 'audio/mushroom.mp3'},
    {'name': 'audio/necklace.mp3', 'path': 'audio/necklace.mp3'},
    {'name': 'audio/nightgown.mp3', 'path': 'audio/nightgown.mp3'},
    {'name': 'audio/nylons.mp3', 'path': 'audio/nylons.mp3'},
    {'name': 'audio/okra.mp3', 'path': 'audio/okra.mp3'},
    {'name': 'audio/onions.mp3', 'path': 'audio/onions.mp3'},
    {'name': 'audio/oriole.mp3', 'path': 'audio/oriole.mp3'},
    {'name': 'audio/ostrich.mp3', 'path': 'audio/ostrich.mp3'},
    {'name': 'audio/overcoat.mp3', 'path': 'audio/overcoat.mp3'},
    {'name': 'audio/overshoes.mp3', 'path': 'audio/overshoes.mp3'},
    {'name': 'audio/owl.mp3', 'path': 'audio/owl.mp3'},
    {'name': 'audio/pajamas.mp3', 'path': 'audio/pajamas.mp3'},
    {'name': 'audio/panties.mp3', 'path': 'audio/panties.mp3'},
    {'name': 'audio/pants.mp3', 'path': 'audio/pants.mp3'},
    {'name': 'audio/parakeet.mp3', 'path': 'audio/parakeet.mp3'},
    {'name': 'audio/parka.mp3', 'path': 'audio/parka.mp3'},
    {'name': 'audio/parrot.mp3', 'path': 'audio/parrot.mp3'},
    {'name': 'audio/parsley.mp3', 'path': 'audio/parsley.mp3'},
    {'name': 'audio/parsnip.mp3', 'path': 'audio/parsnip.mp3'},
    {'name': 'audio/pea.mp3', 'path': 'audio/pea.mp3'},
    {'name': 'audio/peacock.mp3', 'path': 'audio/peacock.mp3'},
    {'name': 'audio/peanut.mp3', 'path': 'audio/peanut.mp3'},
    {'name': 'audio/pelican.mp3', 'path': 'audio/pelican.mp3'},
    {'name': 'audio/penguin.mp3', 'path': 'audio/penguin.mp3'},
    {'name': 'audio/peppers.mp3', 'path': 'audio/peppers.mp3'},
    {'name': 'audio/pheasant.mp3', 'path': 'audio/pheasant.mp3'},
    {'name': 'audio/pickles.mp3', 'path': 'audio/pickles.mp3'},
    {'name': 'audio/pigeon.mp3', 'path': 'audio/pigeon.mp3'},
    {'name': 'audio/potato.mp3', 'path': 'audio/potato.mp3'},
    {'name': 'audio/pumpkin.mp3', 'path': 'audio/pumpkin.mp3'},
    {'name': 'audio/purse.mp3', 'path': 'audio/purse.mp3'},
    {'name': 'audio/radishes.mp3', 'path': 'audio/radishes.mp3'},
    {'name': 'audio/raincoat.mp3', 'path': 'audio/raincoat.mp3'},
    {'name': 'audio/raven.mp3', 'path': 'audio/raven.mp3'},
    {'name': 'audio/redbird.mp3', 'path': 'audio/redbird.mp3'},
    {'name': 'audio/rhubarb.mp3', 'path': 'audio/rhubarb.mp3'},
    {'name': 'audio/rice.mp3', 'path': 'audio/rice.mp3'},
    {'name': 'audio/ring.mp3', 'path': 'audio/ring.mp3'},
    {'name': 'audio/robin.mp3', 'path': 'audio/robin.mp3'},
    {'name': 'audio/romaine.mp3', 'path': 'audio/romaine.mp3'},
    {'name': 'audio/rutabaga.mp3', 'path': 'audio/rutabaga.mp3'},
    {'name': 'audio/sandals.mp3', 'path': 'audio/sandals.mp3'},
    {'name': 'audio/sandpiper.mp3', 'path': 'audio/sandpiper.mp3'},
    {'name': 'audio/sauerkraut.mp3', 'path': 'audio/sauerkraut.mp3'},
    {'name': 'audio/scarf.mp3', 'path': 'audio/scarf.mp3'},
    {'name': 'audio/seagull.mp3', 'path': 'audio/seagull.mp3'},
    {'name': 'audio/seaweed.mp3', 'path': 'audio/seaweed.mp3'},
    {'name': 'audio/shirt.mp3', 'path': 'audio/shirt.mp3'},
    {'name': 'audio/shoes.mp3', 'path': 'audio/shoes.mp3'},
    {'name': 'audio/skirt.mp3', 'path': 'audio/skirt.mp3'},
    {'name': 'audio/slacks.mp3', 'path': 'audio/slacks.mp3'},
    {'name': 'audio/slip.mp3', 'path': 'audio/slip.mp3'},
    {'name': 'audio/slippers.mp3', 'path': 'audio/slippers.mp3'},
    {'name': 'audio/socks.mp3', 'path': 'audio/socks.mp3'},
    {'name': 'audio/sparrow.mp3', 'path': 'audio/sparrow.mp3'},
    {'name': 'audio/spinach.mp3', 'path': 'audio/spinach.mp3'},
    {'name': 'audio/sports jacket.mp3', 'path': 'audio/sports jacket.mp3'},
    {'name': 'audio/squash.mp3', 'path': 'audio/squash.mp3'},
    {'name': 'audio/starling.mp3', 'path': 'audio/starling.mp3'},
    {'name': 'audio/stockings.mp3', 'path': 'audio/stockings.mp3'},
    {'name': 'audio/stork.mp3', 'path': 'audio/stork.mp3'},
    {'name': 'audio/string beans.mp3', 'path': 'audio/string beans.mp3'},
    {'name': 'audio/suit.mp3', 'path': 'audio/suit.mp3'},
    {'name': 'audio/swallow.mp3', 'path': 'audio/swallow.mp3'},
    {'name': 'audio/swan.mp3', 'path': 'audio/swan.mp3'},
    {'name': 'audio/sweater.mp3', 'path': 'audio/sweater.mp3'},
    {'name': 'audio/sweatshirt.mp3', 'path': 'audio/sweatshirt.mp3'},
    {'name': 'audio/sweet potato.mp3', 'path': 'audio/sweet potato.mp3'},
    {'name': 'audio/This is an audio test. Please press the letter P on your keyboard to proceed..mp3', 'path': 'audio/This is an audio test. Please press the letter P on your keyboard to proceed..mp3'},
    {'name': 'audio/thrush.mp3', 'path': 'audio/thrush.mp3'},
    {'name': 'audio/tie.mp3', 'path': 'audio/tie.mp3'},
    {'name': 'audio/titmouse.mp3', 'path': 'audio/titmouse.mp3'},
    {'name': 'audio/tomato.mp3', 'path': 'audio/tomato.mp3'},
    {'name': 'audio/toucan.mp3', 'path': 'audio/toucan.mp3'},
    {'name': 'audio/turkey.mp3', 'path': 'audio/turkey.mp3'},
    {'name': 'audio/turnip greens.mp3', 'path': 'audio/turnip greens.mp3'},
    {'name': 'audio/turnip.mp3', 'path': 'audio/turnip.mp3'},
    {'name': 'audio/tuxedo.mp3', 'path': 'audio/tuxedo.mp3'},
    {'name': 'audio/underpants.mp3', 'path': 'audio/underpants.mp3'},
    {'name': 'audio/undershirt.mp3', 'path': 'audio/undershirt.mp3'},
    {'name': 'audio/vest.mp3', 'path': 'audio/vest.mp3'},
    {'name': 'audio/vulture.mp3', 'path': 'audio/vulture.mp3'},
    {'name': 'audio/watch.mp3', 'path': 'audio/watch.mp3'},
    {'name': 'audio/watercress.mp3', 'path': 'audio/watercress.mp3'},
    {'name': 'audio/wax beans.mp3', 'path': 'audio/wax beans.mp3'},
    {'name': 'audio/woodpecker.mp3', 'path': 'audio/woodpecker.mp3'},
    {'name': 'audio/wren.mp3', 'path': 'audio/wren.mp3'},
    {'name': 'audio/yams.mp3', 'path': 'audio/yams.mp3'},
    {'name': 'stimuli.csv', 'path': 'stimuli.csv'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2024.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  psychoJS.setRedirectUrls('https://app.prolific.com/submissions/complete?cc=REDACTED', 'https://app.prolific.com/submissions/complete?cc=REDACTED');


  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var thisExp;
var win;
var event;
var shuffle;
var sort;
var list_length;
var study_trial_idx;
var study_trial_tot;
var group_trial_idx;
var math_trial_idx;
var math_trial_tot;
var test_trial_idx;
var test_trial_tot;
var studyInstructions_shown;
var freeRecallInstructions_shown;
var consent_check;
var audio_check;
var comprehend_check;
var age_check;
var demographic_check;
var failed_check;
var header_welcome;
var text_welcome_greeting;
var text_welcome_participant;
var text_welcome_instructions;
var footer_welcome;
var key_welcome;
var consentClock;
var text_consent;
var key_consent;
var demographicCheckClock;
var text_demographicCheck;
var key_demographicCheck;
var comprehensionCheckClock;
var text_comprehensionCheck;
var key_comprehensionCheck;
var ageClock;
var text_age;
var textbox_age;
var button_age;
var key_age;
var audioCheckClock;
var sound_audioCheck;
var text_audioCheck;
var key_audioCheck;
var failedCheckClock;
var header_failedCheck;
var text_failedCheck;
var footer_failedCheck;
var experimentInstructionsClock;
var text_experimentInstructions;
var key_experimentInstructions;
var blockInfoClock;
var counter_blockInfo;
var header_blockInfo;
var footer_blockInfo;
var studyInstructionsClock;
var text_studyInstructions;
var key_studyInstructions;
var studyClock;
var focusCross;
var stimuli_study;
var audio_study;
var freeRecallInstructionsClock;
var text_freeRecallInstructions;
var key_freeRecallInstructions;
var testFreeRecallClock;
var textbox_freeRecall;
var button_freeRecall;
var header_freeRecall;
var timer_freeRecall;
var recognitionInstructionsClock;
var key_recognitionInstructions;
var textbox_recognitionInstructions;
var header_recognitionInstuctions;
var footer_recognitionInstructions;
var testRecognitionClock;
var focusCross_recognition;
var stimuli_recognition;
var tooltip_recognition;
var key_recognition;
var attentionCheckClock;
var focusCross_attention;
var stim_attention;
var text_attention;
var tooltip_instructions;
var key_attention;
var reflectionsStrategyClock;
var header_reflectionStrategy;
var textbox_reflectionStrategy;
var button_reclectionStrategy;
var reflectionsOtherClock;
var header_reflectionOther;
var textbox_reflectionOther;
var button_reflectionOther;
var debriefClock;
var text_debrief;
var key_debriefing;
var endScreenClock;
var text_endScreen;
var key_endScreen;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  // Credit: this is from the crib sheet by Wakefield Morys-Carter, Oxford Brookes University
  // See https://docs.google.com/document/d/13jp0QAqQeFlYSjeZS0fDInvgaDzBXjGQNe4VNKbbNHQ/edit?tab=t.0
  
  // Prevent checking the js logs
  //log4javascript.setEnabled(false);
  
  thisExp=psychoJS.experiment;
  win=psychoJS.window;
  event=psychoJS.eventManager; // event, e.g. for event.getKeys() or event.clearEvents()
  shuffle = util.shuffle;
  Array.prototype.append = [].push;
  
  // range
  
  const range = function (size, startAt = 0) { 
    return [...Array(size).keys()].map(i => i + startAt); 
  };
  
  // Sort
  sort = function(array) {
      return array.sort();
  }
  
  // Numerical sort (alternative)
  /*sort = function(array) {
      return array.sort((a, b) => (a - b));
  }
  */
  
  
  // Index
  // Usage: findx =array.index(1) returns the index of the first occurrence of 1 in an array.
  Array.prototype.index = [].indexOf;
  
  // Count
  //Usage: totalScore = score.count(1) counts the number of times 1 appears in an array called score.
  
  Array.prototype.count = function(value) {
  let count = 0;
  this.forEach(item => {
  if (item === value) {
  count++;
  }
  });
  return count;
  }
  
  // Run 'Begin Experiment' code from codeInt
  list_length = 48;
  study_trial_idx = 0;
  study_trial_tot = 0;
  group_trial_idx = 0;
  math_trial_idx = 0;
  math_trial_tot = 0;
  test_trial_idx = 0;
  test_trial_tot = 0;
  studyInstructions_shown = false;
  freeRecallInstructions_shown = false;
  consent_check = null;
  audio_check = null;
  comprehend_check = null;
  age_check = null;
  demographic_check = null;
  failed_check = null;
  
  header_welcome = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_welcome',
    text: 'Welcome!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.35], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  text_welcome_greeting = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_welcome_greeting',
    text: 'Your participant number is:',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  text_welcome_participant = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_welcome_participant',
    text: expInfo["participant"],
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -5.0 
  });
  
  text_welcome_instructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_welcome_instructions',
    text: 'FOR PROLIFIC PARTICIPANTS: Please ensure that the code above matches your Prolific ID so that we can register your participation in the study. If it does not match, you can try reloading the experiment, removing any parameters from the URL. If you encounter any technical issues, please take a screenshot and contact correspondence@himynameissimon.com for troubleshooting.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.2)], draggable: false, height: 0.035,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -6.0 
  });
  
  footer_welcome = new visual.TextStim({
    win: psychoJS.window,
    name: 'footer_welcome',
    text: 'Press the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -7.0 
  });
  
  key_welcome = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "consent"
  consentClock = new util.Clock();
  text_consent = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_consent',
    text: 'INFORMATION ABOUT THIS STUDY\n\nThis study is conducted by a student at Lund University, Sweden, and aims to investigate how memory works. Participation takes approximately 14.5 minutes and is entirely voluntary. You may withdraw at any time by pressing [ESC].\n\nWe will collect your responses and Prolific ID. No sensitive personal data is collected. Your data will be stored securely within the EU under GDPR, and may be shared in anonymized form (with your Prolific ID removed) for academic research purposes. Your Prolific ID will be used only during the project and then permanently deleted.\n\nIf you wish to have your data deleted later, please contact the researcher.\n\nQuestions? Contact:\nSIMON HÖGBORG ROSENGREN (Researcher) – correspondence@himynameissimon.com\nPETER GÄRDENFORS (Supervisor) – peter.gardenfors@lucs.lu.se\n\nBy pressing [Y], you confirm that you have read this information, understand your rights, and consent to participate. Press [N] if you do not wish to take part.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.034,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_consent = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "demographicCheck"
  demographicCheckClock = new util.Clock();
  text_demographicCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_demographicCheck',
    text: 'ABOUT YOU\n\nThis study is intended for participants who are over 18 years old, located in the United States, and fluent in English.\n\nThe experiment also requires that you use a computer with a keyboard and that you are able to hear audio, either through headphones or speakers.\n\nDoes this apply to you?\nPress [Y] for YES or [N] for NO.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_demographicCheck = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "comprehensionCheck"
  comprehensionCheckClock = new util.Clock();
  text_comprehensionCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_comprehensionCheck',
    text: 'COMPREHENSION CHECK\n\nThis is a comprehension check designed to filter out automated responses and inattentive participants. Your instructions are simple: do not press the spacebar to continue. Instead, press the [P] key — as in “Proceed” — to move forward. This step helps ensure that only data from real and attentive participants (like you!) are included in the study.\n\n\nDo not press the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.045,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_comprehensionCheck = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "age"
  ageClock = new util.Clock();
  text_age = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_age',
    text: 'ABOUT YOU\n\nOur memory can be affected by age. That’s why we would like to know how old our participants are.\n\nPlease enter your age in the text box below.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  textbox_age = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_age',
    text: '',
    placeholder: 'Age:',
    font: 'Arial',
    pos: [0, (- 0.15)], 
    draggable: false,
    letterHeight: 0.08,
    lineSpacing: 1.0,
    size: [0.35, 0.15],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: [(- 0.6), (- 0.6), (- 0.6)], borderColor: 'white',
    languageStyle: 'LTR',
    bold: true, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  button_age = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_age',
    text: 'Continue',
    fillColor: 'darkgreen',
    borderColor: 'green',
    color: 'white',
    colorSpace: 'rgb',
    pos: [0, (- 0.4)],
    letterHeight: 0.05,
    size: [0.4, 0.1],
    ori: 0.0
    ,
    depth: -2
  });
  button_age.clock = new util.Clock();
  
  key_age = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "audioCheck"
  audioCheckClock = new util.Clock();
  sound_audioCheck = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  sound_audioCheck.setVolume(1.0);
  text_audioCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_audioCheck',
    text: 'AUDIO TEST\n\nPlease follow the spoken instructions.\nPress [R] to repeat the instructions.\n\nIf you cannot hear the audio, please make sure your sound is turned on and your volume is at a comfortable level. You may also need to reload the experiment or restart your browser.\n\nIf you still cannot hear the audio despite your device working properly, press [N].',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  key_audioCheck = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "failedCheck"
  failedCheckClock = new util.Clock();
  header_failedCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_failedCheck',
    text: 'A Problem Has Occurred',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  text_failedCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_failedCheck',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  footer_failedCheck = new visual.TextStim({
    win: psychoJS.window,
    name: 'footer_failedCheck',
    text: 'You may restart the experiment if you’d like to try again, or close the window and return your submission on Prolific. No data has been saved.\n\nPress [ESC] to exit the program.\n\nNOTE: If you believe this error was caused by a technical issue, please contact correspondence@himynameissimon.com. Thank you!',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  // Initialize components for Routine "experimentInstructions"
  experimentInstructionsClock = new util.Clock();
  text_experimentInstructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_experimentInstructions',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.045,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_experimentInstructions = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "blockInfo"
  blockInfoClock = new util.Clock();
  counter_blockInfo = new visual.TextStim({
    win: psychoJS.window,
    name: 'counter_blockInfo',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.25,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  header_blockInfo = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_blockInfo',
    text: 'Block',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  footer_blockInfo = new visual.TextStim({
    win: psychoJS.window,
    name: 'footer_blockInfo',
    text: 'starts now',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.2)], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  // Initialize components for Routine "studyInstructions"
  studyInstructionsClock = new util.Clock();
  text_studyInstructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_studyInstructions',
    text: 'STUDY PHASE\n\nYou will now see words appear on the screen approximately every two seconds. The words will also be read aloud. Your task is to study the words carefully.\n\nPress the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_studyInstructions = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "study"
  studyClock = new util.Clock();
  focusCross = new visual.TextStim({
    win: psychoJS.window,
    name: 'focusCross',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  stimuli_study = new visual.TextStim({
    win: psychoJS.window,
    name: 'stimuli_study',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.15,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  audio_study = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  audio_study.setVolume(1.0);
  // Initialize components for Routine "freeRecallInstructions"
  freeRecallInstructionsClock = new util.Clock();
  text_freeRecallInstructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_freeRecallInstructions',
    text: 'FREE RECALL MEMORY TEST\n\nWrite down as many words as you can remember, but only include words you are reasonably confident about. Separate each word with a comma, like this:\n\nword 1, word 2, word 3, ...\n\nYou will have up to three minutes to complete this task.\n\nPress the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_freeRecallInstructions = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "testFreeRecall"
  testFreeRecallClock = new util.Clock();
  textbox_freeRecall = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_freeRecall',
    text: '',
    placeholder: 'word 1, word 2, word 3…',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'white',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.1,
    alignment: 'top-center',
    overflow: 'scroll',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  button_freeRecall = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_freeRecall',
    text: 'Continue',
    fillColor: 'darkgreen',
    borderColor: 'green',
    color: 'white',
    colorSpace: 'rgb',
    pos: [0, (- 0.4)],
    letterHeight: 0.05,
    size: [0.4, 0.1],
    ori: 0.0
    ,
    depth: -2
  });
  button_freeRecall.clock = new util.Clock();
  
  header_freeRecall = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_freeRecall',
    text: 'RECALL THE WORDS\nWrite down all the words you can remember from the block without guessing. Separate the words with commas (,)',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  timer_freeRecall = new visual.TextStim({
    win: psychoJS.window,
    name: 'timer_freeRecall',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Initialize components for Routine "recognitionInstructions"
  recognitionInstructionsClock = new util.Clock();
  key_recognitionInstructions = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  textbox_recognitionInstructions = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_recognitionInstructions',
    text: 'You will now complete a recognition test. Words will appear on the screen one at a time. Your task is to decide whether each word is NEW (not shown earlier) or OLD (shown earlier during the study phase). Respond as quickly as possible without compromising the accuracy of your judgment.\n\nFor example:\nIf the word "north" was presented during the study phase, but "south" was not, then "north" would be considered OLD, and "south" would be considered NEW.\n\nYou have four possible answers:\n• Press 1 if you are sure the word is NEW\n• Press 2 if you think the word is probably NEW\n• Press 3 if you think the word is probably OLD\n• Press 4 if you are sure the word is OLD',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1, 0.8],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  header_recognitionInstuctions = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_recognitionInstuctions',
    text: 'RECOGNITION MEMORY TEST',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  footer_recognitionInstructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'footer_recognitionInstructions',
    text: 'Press the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  // Initialize components for Routine "testRecognition"
  testRecognitionClock = new util.Clock();
  focusCross_recognition = new visual.TextStim({
    win: psychoJS.window,
    name: 'focusCross_recognition',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  stimuli_recognition = new visual.TextStim({
    win: psychoJS.window,
    name: 'stimuli_recognition',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.13,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  tooltip_recognition = new visual.TextStim({
    win: psychoJS.window,
    name: 'tooltip_recognition',
    text: 'Is this word NEW (not shown before),\nor OLD (shown during the study phase)?\n\n[1] Sure NEW  •  [2] Probably NEW  •  [3] Probably OLD  •  [4] Sure OLD',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.035,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  key_recognition = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "attentionCheck"
  attentionCheckClock = new util.Clock();
  focusCross_attention = new visual.TextStim({
    win: psychoJS.window,
    name: 'focusCross_attention',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  stim_attention = new visual.TextStim({
    win: psychoJS.window,
    name: 'stim_attention',
    text: 'attention check',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.13,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  text_attention = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_attention',
    text: 'NOTE: This is an attention check.\nINSTRUCTIONS: Press the [P] key, as in “Proceed,” to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.35], draggable: false, height: 0.035,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  tooltip_instructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'tooltip_instructions',
    text: 'NOTE: See the instructions above.\nDo not respond with key 1-4.\n\n[1] Sure NEW\u2003•\u2003[2] Probably NEW\u2003•\u2003[3] Probably OLD\u2003•\u2003[4] Sure OLD',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.035,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  key_attention = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "reflectionsStrategy"
  reflectionsStrategyClock = new util.Clock();
  header_reflectionStrategy = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_reflectionStrategy',
    text: 'YOUR EXPERIENCE\n\nWhat do you think this experiment was about? What strategies did you use to remember the words?',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  textbox_reflectionStrategy = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_reflectionStrategy',
    text: '',
    placeholder: 'Type your answer here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'white',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.05,
    alignment: 'top-left',
    overflow: 'scroll',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  button_reclectionStrategy = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_reclectionStrategy',
    text: 'Continue',
    fillColor: 'darkgreen',
    borderColor: 'green',
    color: 'white',
    colorSpace: 'rgb',
    pos: [0, (- 0.4)],
    letterHeight: 0.05,
    size: [0.4, 0.1],
    ori: 0.0
    ,
    depth: -2
  });
  button_reclectionStrategy.clock = new util.Clock();
  
  // Initialize components for Routine "reflectionsOther"
  reflectionsOtherClock = new util.Clock();
  header_reflectionOther = new visual.TextStim({
    win: psychoJS.window,
    name: 'header_reflectionOther',
    text: 'REFLECTIONS\n\nDo you have any thoughts about the experiment? Do you have any feedback for the test administrator? Please enter your comments in the text box below. Note: Your feedback is anonymous, and we will not be able to respond. If you would like a reply, please email correspondence@himynameissimon.com.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.38], draggable: false, height: 0.028,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  textbox_reflectionOther = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_reflectionOther',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'white',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.05,
    alignment: 'top-left',
    overflow: 'scroll',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  button_reflectionOther = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_reflectionOther',
    text: 'Continue',
    fillColor: 'darkgreen',
    borderColor: 'green',
    color: 'white',
    colorSpace: 'rgb',
    pos: [0, (- 0.4)],
    letterHeight: 0.05,
    size: [0.4, 0.1],
    ori: 0.0
    ,
    depth: -2
  });
  button_reflectionOther.clock = new util.Clock();
  
  // Initialize components for Routine "debrief"
  debriefClock = new util.Clock();
  text_debrief = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_debrief',
    text: 'DEBRIEFING\n\nNote: Please do not close this window yet! Your data will only be saved once the experiment program has fully exited.\n\nFirst of all: thank you so much for your contribution to our study! Now that the experiment is over, we would like to explain its purpose. In 1995, McDermott and Roediger demonstrated that “false memories” could be induced by having participants study lists of words strongly associated with a “lure” word. For example, participants who studied words like “bed,” “nap,” and “night” often reported having seen the associated word “sleep,” even though the lure word was never actually included in the study material.\n\nThe purpose of this study was to investigate whether the likelihood of false memories can be predicted based on a word’s conceptual proximity to the other words in the list.\n\nThis project is expected to be completed in June 2025. If you are interested in reading the final report, feel free to reach out. You can email us at correspondence@himynameissimon.com.\n\nPress the [Spacebar] to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_debriefing = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "endScreen"
  endScreenClock = new util.Clock();
  text_endScreen = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_endScreen',
    text: 'Thank You for Your Participation!\n\nWe truly appreciate your contribution to the study.\n\nMake sure you have a stable internet connection when your data is being saved. If you encounter any technical issues, take a screenshot of the error message and contact correspondence@himynameissimon.com.\n\nYou may now press the [Spacebar] to exit the experiment. Please do not close the window until you have received confirmation that your data has been saved. After the experiment, you will be redirected to Prolific’s page.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_endScreen = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var welcomeMaxDurationReached;
var stimuli;
var stim_matrix;
var df_stim;
var pruned_stim_matrix;
var pruned_stim;
var split_stimuli;
var study_exclusive_words;
var study_tested_words;
var lure_words;
var study_list;
var test_list;
var challenge_list;
var num_groups;
var num_stim;
var num_test_trials;
var _key_welcome_allKeys;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_both
    // Load csv
    
    stimuli = new TrialHandler({
    psychoJS: psychoJS,
    nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
    extraInfo: expInfo, originPath: undefined,
    trialList: 'stimuli.csv',
    seed: undefined, name: 'stimuli'});
    
    
    // Unpacker
    
    function processStimuli(trialList) {
        let rowIndex = 0;
        let unpackedGroups = [];
        let currentGroup = "";
        let unpackedWord = [];
    
        for (let rowx of trialList) {
    
            if (rowx.group === currentGroup) {
                unpackedWord.push(rowIndex);
            } else {
                unpackedWord = [rowIndex];
                unpackedGroups.push(unpackedWord);
                currentGroup = rowx.group;
    
            }
    
            rowIndex += 1; // Counter
        }
    
        return unpackedGroups;
    }
    
    
    // Split into lists
    function splitStimuli(stimMatrix) {
        // Initiera dictionary för output
        let result = {
            "study_exclusive_words": [],
            "study_tested_words": [],
            "lure_words": [],
            "study_list": [],
            "test_list": [],
            "challenge_list": []
        };
    
        // Dela upp listorna
        for (let i = 0; i < stimMatrix.length; i++) {
            let category = stimMatrix[i];
            let n = category.length;
            let third = Math.floor(n / 3); // Antal element i varje del (avrundas nedåt)
    
            // Slice listan
            let study_exclusive = category.slice(0, third); // Första tredjedelen
            let study_tested = category.slice(third, 2 * third); // Andra tredjedelen
            let lure_list = category.slice(2 * third); // Sista tredjedelen
    
            // Lagra i dictionary
            result["study_exclusive_words"].push(study_exclusive);
            result["study_tested_words"].push(study_tested);
            result["lure_words"].push(lure_list);
    
            // Kombinera study_exclusive och study_tested för study_list
            let combined_study = [];
            combined_study = combined_study.concat(study_exclusive, study_tested);
            result["study_list"].push(combined_study);
    
            // Lägg till lure och study_tested i en platt lista för test_list
            for (let j = 0; j < lure_list.length; j++) {
                result["test_list"].push(lure_list[j]);
                result["challenge_list"].push(lure_list[j]);
            }
            for (let j = 0; j < study_tested.length; j++) {
                result["test_list"].push(study_tested[j]);
            }
        }
    
        return result;
    }
    
    // Stim frame
    
    function stimDfUnpack(trList) {
        // Expects a PsychoPy trialList (array of objects).
        // Returns a nested array with header "word", "group", idx.
        let stimFrame = [];
        
        stimFrame.push(...trList.map((row, idx) => [
            String(row.word || ""), 
            String(row.group || ""), 
            idx
        ]));
        
        return stimFrame;
    }
    
    // Pruning stim matrix to list length
    
    function pruneStimMatrix(stim_matrix, list_length) {
        var pruned_stim = [];
    
        for (var i = 0; i < stim_matrix.length; i++) {
            var stim_group = stim_matrix[i];
            util.shuffle(stim_group);
    
            if (stim_group.length > list_length) {
                var pruned_items = stim_group.slice(list_length);
                pruned_stim.push(pruned_items);
                stim_matrix[i] = stim_group.slice(0, list_length);
            } else {
                stim_matrix[i] = stim_group;
                pruned_stim.push([]);
            }
        }
    
        return [stim_matrix, pruned_stim];
    }
    // Run 'Begin Routine' code from codeInt
    stim_matrix = processStimuli(stimuli.trialList);
    df_stim = stimDfUnpack(stimuli.trialList);
    pruned_stim_matrix = pruneStimMatrix(stim_matrix, list_length);
    stim_matrix = pruned_stim_matrix[0];
    pruned_stim = pruned_stim_matrix[1];
    split_stimuli = splitStimuli(stim_matrix);
    study_exclusive_words = split_stimuli["study_exclusive_words"];
    study_tested_words = split_stimuli["study_tested_words"];
    lure_words = split_stimuli["lure_words"];
    study_list = split_stimuli["study_list"];
    test_list = split_stimuli["test_list"];
    challenge_list = split_stimuli["challenge_list"];
    util.shuffle(study_list);
    util.shuffle(test_list);
    for (var stim_order, _pj_c = 0, _pj_a = study_list, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        stim_order = _pj_a[_pj_c];
        util.shuffle(stim_order);
    }
    num_groups = stim_matrix.length;
    num_stim = stimuli.nTotal;
    num_test_trials = test_list.length;
    
    key_welcome.keys = undefined;
    key_welcome.rt = undefined;
    _key_welcome_allKeys = [];
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(header_welcome);
    welcomeComponents.push(text_welcome_greeting);
    welcomeComponents.push(text_welcome_participant);
    welcomeComponents.push(text_welcome_instructions);
    welcomeComponents.push(footer_welcome);
    welcomeComponents.push(key_welcome);
    
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *header_welcome* updates
    if (t >= 0.0 && header_welcome.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_welcome.tStart = t;  // (not accounting for frame time here)
      header_welcome.frameNStart = frameN;  // exact frame index
      
      header_welcome.setAutoDraw(true);
    }
    
    
    // *text_welcome_greeting* updates
    if (t >= 0.0 && text_welcome_greeting.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_welcome_greeting.tStart = t;  // (not accounting for frame time here)
      text_welcome_greeting.frameNStart = frameN;  // exact frame index
      
      text_welcome_greeting.setAutoDraw(true);
    }
    
    
    // *text_welcome_participant* updates
    if (t >= 0.0 && text_welcome_participant.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_welcome_participant.tStart = t;  // (not accounting for frame time here)
      text_welcome_participant.frameNStart = frameN;  // exact frame index
      
      text_welcome_participant.setAutoDraw(true);
    }
    
    
    // *text_welcome_instructions* updates
    if (t >= 0.0 && text_welcome_instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_welcome_instructions.tStart = t;  // (not accounting for frame time here)
      text_welcome_instructions.frameNStart = frameN;  // exact frame index
      
      text_welcome_instructions.setAutoDraw(true);
    }
    
    
    // *footer_welcome* updates
    if (t >= 0.0 && footer_welcome.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      footer_welcome.tStart = t;  // (not accounting for frame time here)
      footer_welcome.frameNStart = frameN;  // exact frame index
      
      footer_welcome.setAutoDraw(true);
    }
    
    
    // *key_welcome* updates
    if (t >= 0.2 && key_welcome.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_welcome.tStart = t;  // (not accounting for frame time here)
      key_welcome.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_welcome.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_welcome.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_welcome.clearEvents(); });
    }
    
    if (key_welcome.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_welcome.getKeys({keyList: ['space'], waitRelease: false});
      _key_welcome_allKeys = _key_welcome_allKeys.concat(theseKeys);
      if (_key_welcome_allKeys.length > 0) {
        key_welcome.keys = _key_welcome_allKeys[_key_welcome_allKeys.length - 1].name;  // just the last key pressed
        key_welcome.rt = _key_welcome_allKeys[_key_welcome_allKeys.length - 1].rt;
        key_welcome.duration = _key_welcome_allKeys[_key_welcome_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    welcomeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    // Run 'End Routine' code from codeInt
    psychoJS.experiment.addData("num_groups", num_groups);
    psychoJS.experiment.addData("num_stim", num_stim);
    psychoJS.experiment.addData("list_length", list_length);
    psychoJS.experiment.addData("study_exclusive_words", study_exclusive_words);
    psychoJS.experiment.addData("study_tested_words", study_tested_words);
    psychoJS.experiment.addData("lure_words", lure_words);
    psychoJS.experiment.addData("study_list", study_list);
    psychoJS.experiment.addData("test_list", test_list);
    psychoJS.experiment.addData("challenge_list", challenge_list);
    psychoJS.experiment.addData("pruned_stim", pruned_stim);
    psychoJS.experiment.addData("df_stim", df_stim);
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_welcome.corr, level);
    }
    psychoJS.experiment.addData('key_welcome.keys', key_welcome.keys);
    if (typeof key_welcome.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_welcome.rt', key_welcome.rt);
        psychoJS.experiment.addData('key_welcome.duration', key_welcome.duration);
        routineTimer.reset();
        }
    
    key_welcome.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var consentMaxDurationReached;
var _key_consent_allKeys;
var consentMaxDuration;
var consentComponents;
function consentRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'consent' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    consentClock.reset();
    routineTimer.reset();
    consentMaxDurationReached = false;
    // update component parameters for each repeat
    key_consent.keys = undefined;
    key_consent.rt = undefined;
    _key_consent_allKeys = [];
    psychoJS.experiment.addData('consent.started', globalClock.getTime());
    consentMaxDuration = null
    // keep track of which components have finished
    consentComponents = [];
    consentComponents.push(text_consent);
    consentComponents.push(key_consent);
    
    consentComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function consentRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'consent' ---
    // get current time
    t = consentClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_consent* updates
    if (t >= 0.0 && text_consent.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_consent.tStart = t;  // (not accounting for frame time here)
      text_consent.frameNStart = frameN;  // exact frame index
      
      text_consent.setAutoDraw(true);
    }
    
    
    // *key_consent* updates
    if (t >= 0.0 && key_consent.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_consent.tStart = t;  // (not accounting for frame time here)
      key_consent.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_consent.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_consent.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_consent.clearEvents(); });
    }
    
    if (key_consent.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_consent.getKeys({keyList: ['y', 'n'], waitRelease: true});
      _key_consent_allKeys = _key_consent_allKeys.concat(theseKeys);
      if (_key_consent_allKeys.length > 0) {
        key_consent.keys = _key_consent_allKeys[_key_consent_allKeys.length - 1].name;  // just the last key pressed
        key_consent.rt = _key_consent_allKeys[_key_consent_allKeys.length - 1].rt;
        key_consent.duration = _key_consent_allKeys[_key_consent_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    consentComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function consentRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'consent' ---
    consentComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('consent.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_consent.corr, level);
    }
    psychoJS.experiment.addData('key_consent.keys', key_consent.keys);
    if (typeof key_consent.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_consent.rt', key_consent.rt);
        psychoJS.experiment.addData('key_consent.duration', key_consent.duration);
        routineTimer.reset();
        }
    
    key_consent.stop();
    // Run 'End Routine' code from code_consent
    if ((key_consent.keys === "n")) {
        consent_check = false;
        failed_check = true;
    } else {
        consent_check = true;
    }
    
    // the Routine "consent" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var demographicCheckMaxDurationReached;
var _key_demographicCheck_allKeys;
var demographicCheckMaxDuration;
var demographicCheckComponents;
function demographicCheckRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demographicCheck' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    demographicCheckClock.reset();
    routineTimer.reset();
    demographicCheckMaxDurationReached = false;
    // update component parameters for each repeat
    key_demographicCheck.keys = undefined;
    key_demographicCheck.rt = undefined;
    _key_demographicCheck_allKeys = [];
    // Run 'Begin Routine' code from code_demographicCheck
    if (failed_check) {
        continueRoutine = false;
    }
    
    psychoJS.experiment.addData('demographicCheck.started', globalClock.getTime());
    demographicCheckMaxDuration = null
    // keep track of which components have finished
    demographicCheckComponents = [];
    demographicCheckComponents.push(text_demographicCheck);
    demographicCheckComponents.push(key_demographicCheck);
    
    demographicCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function demographicCheckRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demographicCheck' ---
    // get current time
    t = demographicCheckClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_demographicCheck* updates
    if (t >= 0.0 && text_demographicCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_demographicCheck.tStart = t;  // (not accounting for frame time here)
      text_demographicCheck.frameNStart = frameN;  // exact frame index
      
      text_demographicCheck.setAutoDraw(true);
    }
    
    
    // *key_demographicCheck* updates
    if (t >= 0.0 && key_demographicCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_demographicCheck.tStart = t;  // (not accounting for frame time here)
      key_demographicCheck.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      key_demographicCheck.clock.reset();
      key_demographicCheck.start();
    }
    
    if (key_demographicCheck.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_demographicCheck.getKeys({keyList: ['y', 'n'], waitRelease: true});
      _key_demographicCheck_allKeys = _key_demographicCheck_allKeys.concat(theseKeys);
      if (_key_demographicCheck_allKeys.length > 0) {
        key_demographicCheck.keys = _key_demographicCheck_allKeys[_key_demographicCheck_allKeys.length - 1].name;  // just the last key pressed
        key_demographicCheck.rt = _key_demographicCheck_allKeys[_key_demographicCheck_allKeys.length - 1].rt;
        key_demographicCheck.duration = _key_demographicCheck_allKeys[_key_demographicCheck_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    demographicCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function demographicCheckRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demographicCheck' ---
    demographicCheckComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('demographicCheck.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_demographicCheck.corr, level);
    }
    psychoJS.experiment.addData('key_demographicCheck.keys', key_demographicCheck.keys);
    if (typeof key_demographicCheck.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_demographicCheck.rt', key_demographicCheck.rt);
        psychoJS.experiment.addData('key_demographicCheck.duration', key_demographicCheck.duration);
        routineTimer.reset();
        }
    
    key_demographicCheck.stop();
    // Run 'End Routine' code from code_demographicCheck
    if ((key_demographicCheck.keys === "n")) {
        demographic_check = false;
        failed_check = true;
    } else {
        demographic_check = true;
    }
    
    // the Routine "demographicCheck" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var comprehensionCheckMaxDurationReached;
var _key_comprehensionCheck_allKeys;
var comprehensionCheckMaxDuration;
var comprehensionCheckComponents;
function comprehensionCheckRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'comprehensionCheck' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    comprehensionCheckClock.reset();
    routineTimer.reset();
    comprehensionCheckMaxDurationReached = false;
    // update component parameters for each repeat
    key_comprehensionCheck.keys = undefined;
    key_comprehensionCheck.rt = undefined;
    _key_comprehensionCheck_allKeys = [];
    // Run 'Begin Routine' code from code_comprehensionCheck
    if (failed_check) {
        continueRoutine = false;
    }
    
    psychoJS.experiment.addData('comprehensionCheck.started', globalClock.getTime());
    comprehensionCheckMaxDuration = null
    // keep track of which components have finished
    comprehensionCheckComponents = [];
    comprehensionCheckComponents.push(text_comprehensionCheck);
    comprehensionCheckComponents.push(key_comprehensionCheck);
    
    comprehensionCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function comprehensionCheckRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'comprehensionCheck' ---
    // get current time
    t = comprehensionCheckClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_comprehensionCheck* updates
    if (t >= 0.0 && text_comprehensionCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_comprehensionCheck.tStart = t;  // (not accounting for frame time here)
      text_comprehensionCheck.frameNStart = frameN;  // exact frame index
      
      text_comprehensionCheck.setAutoDraw(true);
    }
    
    
    // *key_comprehensionCheck* updates
    if (t >= 0.0 && key_comprehensionCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_comprehensionCheck.tStart = t;  // (not accounting for frame time here)
      key_comprehensionCheck.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_comprehensionCheck.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_comprehensionCheck.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_comprehensionCheck.clearEvents(); });
    }
    
    if (key_comprehensionCheck.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_comprehensionCheck.getKeys({keyList: ['z', 'e', 'm', 'p', 'space'], waitRelease: true});
      _key_comprehensionCheck_allKeys = _key_comprehensionCheck_allKeys.concat(theseKeys);
      if (_key_comprehensionCheck_allKeys.length > 0) {
        key_comprehensionCheck.keys = _key_comprehensionCheck_allKeys[_key_comprehensionCheck_allKeys.length - 1].name;  // just the last key pressed
        key_comprehensionCheck.rt = _key_comprehensionCheck_allKeys[_key_comprehensionCheck_allKeys.length - 1].rt;
        key_comprehensionCheck.duration = _key_comprehensionCheck_allKeys[_key_comprehensionCheck_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    comprehensionCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function comprehensionCheckRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'comprehensionCheck' ---
    comprehensionCheckComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('comprehensionCheck.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_comprehensionCheck.corr, level);
    }
    psychoJS.experiment.addData('key_comprehensionCheck.keys', key_comprehensionCheck.keys);
    if (typeof key_comprehensionCheck.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_comprehensionCheck.rt', key_comprehensionCheck.rt);
        psychoJS.experiment.addData('key_comprehensionCheck.duration', key_comprehensionCheck.duration);
        routineTimer.reset();
        }
    
    key_comprehensionCheck.stop();
    // Run 'End Routine' code from code_comprehensionCheck
    if ((key_comprehensionCheck.keys !== "p")) {
        comprehend_check = false;
        failed_check = true;
        console.log("did not pass comprehend");
    } else {
        comprehend_check = true;
        console.log(`passed comprehend`);
    }
    
    // the Routine "comprehensionCheck" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ageMaxDurationReached;
var _key_age_allKeys;
var ageMaxDuration;
var ageComponents;
function ageRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'age' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    ageClock.reset();
    routineTimer.reset();
    ageMaxDurationReached = false;
    // update component parameters for each repeat
    textbox_age.setText('');
    textbox_age.refresh();
    // reset button_age to account for continued clicks & clear times on/off
    button_age.reset()
    // Run 'Begin Routine' code from code_age
    if (failed_check) {
        continueRoutine = false;
    }
    
    key_age.keys = undefined;
    key_age.rt = undefined;
    _key_age_allKeys = [];
    psychoJS.experiment.addData('age.started', globalClock.getTime());
    ageMaxDuration = null
    // keep track of which components have finished
    ageComponents = [];
    ageComponents.push(text_age);
    ageComponents.push(textbox_age);
    ageComponents.push(button_age);
    ageComponents.push(key_age);
    
    ageComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ageRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'age' ---
    // get current time
    t = ageClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_age* updates
    if (t >= 0 && text_age.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_age.tStart = t;  // (not accounting for frame time here)
      text_age.frameNStart = frameN;  // exact frame index
      
      text_age.setAutoDraw(true);
    }
    
    
    // *textbox_age* updates
    if (t >= 0 && textbox_age.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_age.tStart = t;  // (not accounting for frame time here)
      textbox_age.frameNStart = frameN;  // exact frame index
      
      textbox_age.setAutoDraw(true);
    }
    
    
    // *button_age* updates
    if (t >= 0 && button_age.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_age.tStart = t;  // (not accounting for frame time here)
      button_age.frameNStart = frameN;  // exact frame index
      
      button_age.setAutoDraw(true);
    }
    
    if (button_age.status === PsychoJS.Status.STARTED) {
      // check whether button_age has been pressed
      if (button_age.isClicked) {
        if (!button_age.wasClicked) {
          // store time of first click
          button_age.timesOn.push(button_age.clock.getTime());
          // store time clicked until
          button_age.timesOff.push(button_age.clock.getTime());
        } else {
          // update time clicked until;
          button_age.timesOff[button_age.timesOff.length - 1] = button_age.clock.getTime();
        }
        if (!button_age.wasClicked) {
          // end routine when button_age is clicked
          continueRoutine = false;
          
        }
        // if button_age is still clicked next frame, it is not a new click
        button_age.wasClicked = true;
      } else {
        // if button_age is clicked next frame, it is a new click
        button_age.wasClicked = false;
      }
    } else {
      // keep clock at 0 if button_age hasn't started / has finished
      button_age.clock.reset();
      // if button_age is clicked next frame, it is a new click
      button_age.wasClicked = false;
    }
    
    // *key_age* updates
    if (t >= 0.0 && key_age.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_age.tStart = t;  // (not accounting for frame time here)
      key_age.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_age.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_age.start(); }); // start on screen flip
    }
    
    if (key_age.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_age.getKeys({keyList: ['return'], waitRelease: false});
      _key_age_allKeys = _key_age_allKeys.concat(theseKeys);
      if (_key_age_allKeys.length > 0) {
        key_age.keys = _key_age_allKeys[_key_age_allKeys.length - 1].name;  // just the last key pressed
        key_age.rt = _key_age_allKeys[_key_age_allKeys.length - 1].rt;
        key_age.duration = _key_age_allKeys[_key_age_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    ageComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ageRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'age' ---
    ageComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('age.stopped', globalClock.getTime());
    psychoJS.experiment.addData('textbox_age.text',textbox_age.text)
    psychoJS.experiment.addData('button_age.numClicks', button_age.numClicks);
    psychoJS.experiment.addData('button_age.timesOn', button_age.timesOn);
    psychoJS.experiment.addData('button_age.timesOff', button_age.timesOff);
    // Run 'End Routine' code from code_age
    try {
        let evaluate_age = parseInt(textbox_age.getText());
        if (isNaN(evaluate_age)) {
            throw "Invalid input";
        }
        if (evaluate_age >= 18) {
            age_check = true;
            console.log("passed age check");
        } else {
            throw "Underage";
        }
    } catch (e) {
        console.log("Did not pass age check:", e);
        age_check = false;
        failed_check = true;
    }
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_age.corr, level);
    }
    psychoJS.experiment.addData('key_age.keys', key_age.keys);
    if (typeof key_age.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_age.rt', key_age.rt);
        psychoJS.experiment.addData('key_age.duration', key_age.duration);
        routineTimer.reset();
        }
    
    key_age.stop();
    // the Routine "age" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var loop_audioCheck;
function loop_audioCheckLoopBegin(loop_audioCheckLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    loop_audioCheck = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 99, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'loop_audioCheck'
    });
    psychoJS.experiment.addLoop(loop_audioCheck); // add the loop to the experiment
    currentLoop = loop_audioCheck;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    loop_audioCheck.forEach(function() {
      snapshot = loop_audioCheck.getSnapshot();
    
      loop_audioCheckLoopScheduler.add(importConditions(snapshot));
      loop_audioCheckLoopScheduler.add(audioCheckRoutineBegin(snapshot));
      loop_audioCheckLoopScheduler.add(audioCheckRoutineEachFrame());
      loop_audioCheckLoopScheduler.add(audioCheckRoutineEnd(snapshot));
      loop_audioCheckLoopScheduler.add(loop_audioCheckLoopEndIteration(loop_audioCheckLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function loop_audioCheckLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(loop_audioCheck);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function loop_audioCheckLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var group_trial;
function group_trialLoopBegin(group_trialLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    group_trial = new TrialHandler({
      psychoJS: psychoJS,
      nReps: num_groups, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'group_trial'
    });
    psychoJS.experiment.addLoop(group_trial); // add the loop to the experiment
    currentLoop = group_trial;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    group_trial.forEach(function() {
      snapshot = group_trial.getSnapshot();
    
      group_trialLoopScheduler.add(importConditions(snapshot));
      group_trialLoopScheduler.add(blockInfoRoutineBegin(snapshot));
      group_trialLoopScheduler.add(blockInfoRoutineEachFrame());
      group_trialLoopScheduler.add(blockInfoRoutineEnd(snapshot));
      group_trialLoopScheduler.add(studyInstructionsRoutineBegin(snapshot));
      group_trialLoopScheduler.add(studyInstructionsRoutineEachFrame());
      group_trialLoopScheduler.add(studyInstructionsRoutineEnd(snapshot));
      const study_trialLoopScheduler = new Scheduler(psychoJS);
      group_trialLoopScheduler.add(study_trialLoopBegin(study_trialLoopScheduler, snapshot));
      group_trialLoopScheduler.add(study_trialLoopScheduler);
      group_trialLoopScheduler.add(study_trialLoopEnd);
      group_trialLoopScheduler.add(freeRecallInstructionsRoutineBegin(snapshot));
      group_trialLoopScheduler.add(freeRecallInstructionsRoutineEachFrame());
      group_trialLoopScheduler.add(freeRecallInstructionsRoutineEnd(snapshot));
      group_trialLoopScheduler.add(testFreeRecallRoutineBegin(snapshot));
      group_trialLoopScheduler.add(testFreeRecallRoutineEachFrame());
      group_trialLoopScheduler.add(testFreeRecallRoutineEnd(snapshot));
      group_trialLoopScheduler.add(group_trialLoopEndIteration(group_trialLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var study_trial;
function study_trialLoopBegin(study_trialLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    study_trial = new TrialHandler({
      psychoJS: psychoJS,
      nReps: num_words_in_group, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'study_trial'
    });
    psychoJS.experiment.addLoop(study_trial); // add the loop to the experiment
    currentLoop = study_trial;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    study_trial.forEach(function() {
      snapshot = study_trial.getSnapshot();
    
      study_trialLoopScheduler.add(importConditions(snapshot));
      study_trialLoopScheduler.add(studyRoutineBegin(snapshot));
      study_trialLoopScheduler.add(studyRoutineEachFrame());
      study_trialLoopScheduler.add(studyRoutineEnd(snapshot));
      study_trialLoopScheduler.add(study_trialLoopEndIteration(study_trialLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function study_trialLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(study_trial);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function study_trialLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function group_trialLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(group_trial);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function group_trialLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var test_trial;
function test_trialLoopBegin(test_trialLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    test_trial = new TrialHandler({
      psychoJS: psychoJS,
      nReps: num_test_trials, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'test_trial'
    });
    psychoJS.experiment.addLoop(test_trial); // add the loop to the experiment
    currentLoop = test_trial;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    test_trial.forEach(function() {
      snapshot = test_trial.getSnapshot();
    
      test_trialLoopScheduler.add(importConditions(snapshot));
      test_trialLoopScheduler.add(testRecognitionRoutineBegin(snapshot));
      test_trialLoopScheduler.add(testRecognitionRoutineEachFrame());
      test_trialLoopScheduler.add(testRecognitionRoutineEnd(snapshot));
      test_trialLoopScheduler.add(test_trialLoopEndIteration(test_trialLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function test_trialLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(test_trial);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function test_trialLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var audioCheckMaxDurationReached;
var _key_audioCheck_allKeys;
var audioCheckMaxDuration;
var audioCheckComponents;
function audioCheckRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'audioCheck' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    audioCheckClock.reset();
    routineTimer.reset();
    audioCheckMaxDurationReached = false;
    // update component parameters for each repeat
    sound_audioCheck.setValue('audio/audiotest.mp3');
    sound_audioCheck.setVolume(1.0);
    key_audioCheck.keys = undefined;
    key_audioCheck.rt = undefined;
    _key_audioCheck_allKeys = [];
    // Run 'Begin Routine' code from code_audioCheck
    if (failed_check) {
        loop_audioCheck.finished = true;
        continueRoutine = false;
    }
    
    psychoJS.experiment.addData('audioCheck.started', globalClock.getTime());
    audioCheckMaxDuration = null
    // keep track of which components have finished
    audioCheckComponents = [];
    audioCheckComponents.push(sound_audioCheck);
    audioCheckComponents.push(text_audioCheck);
    audioCheckComponents.push(key_audioCheck);
    
    audioCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function audioCheckRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'audioCheck' ---
    // get current time
    t = audioCheckClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // start/stop sound_audioCheck
    if (t >= 0.1 && sound_audioCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sound_audioCheck.tStart = t;  // (not accounting for frame time here)
      sound_audioCheck.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ sound_audioCheck.play(); });  // screen flip
      sound_audioCheck.status = PsychoJS.Status.STARTED;
    }
    if (t >= (sound_audioCheck.getDuration() + sound_audioCheck.tStart)     && sound_audioCheck.status === PsychoJS.Status.STARTED) {
      sound_audioCheck.stop();  // stop the sound (if longer than duration)
      sound_audioCheck.status = PsychoJS.Status.FINISHED;
    }
    
    // *text_audioCheck* updates
    if (t >= 0.0 && text_audioCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_audioCheck.tStart = t;  // (not accounting for frame time here)
      text_audioCheck.frameNStart = frameN;  // exact frame index
      
      text_audioCheck.setAutoDraw(true);
    }
    
    
    // *key_audioCheck* updates
    if (t >= 0.0 && key_audioCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_audioCheck.tStart = t;  // (not accounting for frame time here)
      key_audioCheck.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_audioCheck.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_audioCheck.start(); }); // start on screen flip
    }
    
    if (key_audioCheck.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_audioCheck.getKeys({keyList: ['r', 'p', 'space', 'n'], waitRelease: true});
      _key_audioCheck_allKeys = _key_audioCheck_allKeys.concat(theseKeys);
      if (_key_audioCheck_allKeys.length > 0) {
        key_audioCheck.keys = _key_audioCheck_allKeys.map((key) => key.name);  // storing all keys
        key_audioCheck.rt = _key_audioCheck_allKeys.map((key) => key.rt);
        key_audioCheck.duration = _key_audioCheck_allKeys.map((key) => key.duration);
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    audioCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var _pj;
function audioCheckRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'audioCheck' ---
    audioCheckComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('audioCheck.stopped', globalClock.getTime());
    sound_audioCheck.stop();  // ensure sound has stopped at end of Routine
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_audioCheck.corr, level);
    }
    psychoJS.experiment.addData('key_audioCheck.keys', key_audioCheck.keys);
    if (typeof key_audioCheck.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_audioCheck.rt', key_audioCheck.rt);
        psychoJS.experiment.addData('key_audioCheck.duration', key_audioCheck.duration);
        routineTimer.reset();
        }
    
    key_audioCheck.stop();
    // Run 'End Routine' code from code_audioCheck
    var _pj;
    function _pj_snippets(container) {
        function in_es6(left, right) {
            if (((right instanceof Array) || ((typeof right) === "string"))) {
                return (right.indexOf(left) > (- 1));
            } else {
                if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                    return right.has(left);
                } else {
                    return (left in right);
                }
            }
        }
        container["in_es6"] = in_es6;
        return container;
    }
    _pj = {};
    _pj_snippets(_pj);
    try {
        if (_pj.in_es6("p", key_audioCheck.keys)) {
            audio_check = true;
            loop_audioCheck.finished = true;
            console.log("passed audio check");
        } else {
            if (_pj.in_es6("n", key_audioCheck.keys)) {
                audio_check = false;
                failed_check = true;
                loop_audioCheck.finished = true;
                console.log("did not pass audio check");
            }
        }
    } catch(e) {
        loop_audioCheck.finished = true;
        continueRoutine = false;
    }
    
    // the Routine "audioCheck" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var failedCheckMaxDurationReached;
var failed_check_reason;
var failed_check_error;
var failedCheckMaxDuration;
var failedCheckComponents;
function failedCheckRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'failedCheck' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    failedCheckClock.reset();
    routineTimer.reset();
    failedCheckMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_failedCheck
    if ((! failed_check)) {
        console.log("Passed check");
        continueRoutine = false;
    } else {
        console.log("Failed check");
    }
    failed_check_reason = {"audio": "You indicated that you could not hear the experiment audio.", "targetgroup": "You indicated that you do not meet the target group criteria.", "consent": "You indicated that you did not consent to participate in the study.", "age": "You indicated that you are under 18 years old, or you did not provide your age in the correct format.", "comprehension": "You did not follow the instructions during the comprehension test."};
    failed_check_error = "";
    if ((! consent_check)) {
        failed_check_error = failed_check_reason["consent"];
    } else {
        if ((! demographic_check)) {
            failed_check_error = failed_check_reason["targetgroup"];
        } else {
            if ((! comprehend_check)) {
                failed_check_error = failed_check_reason["comprehension"];
            } else {
                if ((! age_check)) {
                    failed_check_error = failed_check_reason["age"];
                } else {
                    if ((! audio_check)) {
                        failed_check_error = failed_check_reason["audio"];
                    } else {
                        failed_check_error = "A technical problem has occured";
                    }
                }
            }
        }
    }
    
    text_failedCheck.setText(failed_check_error);
    psychoJS.experiment.addData('failedCheck.started', globalClock.getTime());
    failedCheckMaxDuration = null
    // keep track of which components have finished
    failedCheckComponents = [];
    failedCheckComponents.push(header_failedCheck);
    failedCheckComponents.push(text_failedCheck);
    failedCheckComponents.push(footer_failedCheck);
    
    failedCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function failedCheckRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'failedCheck' ---
    // get current time
    t = failedCheckClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *header_failedCheck* updates
    if (t >= 0.0 && header_failedCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_failedCheck.tStart = t;  // (not accounting for frame time here)
      header_failedCheck.frameNStart = frameN;  // exact frame index
      
      header_failedCheck.setAutoDraw(true);
    }
    
    
    // *text_failedCheck* updates
    if (t >= 0.0 && text_failedCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_failedCheck.tStart = t;  // (not accounting for frame time here)
      text_failedCheck.frameNStart = frameN;  // exact frame index
      
      text_failedCheck.setAutoDraw(true);
    }
    
    
    // *footer_failedCheck* updates
    if (t >= 0.0 && footer_failedCheck.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      footer_failedCheck.tStart = t;  // (not accounting for frame time here)
      footer_failedCheck.frameNStart = frameN;  // exact frame index
      
      footer_failedCheck.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    failedCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function failedCheckRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'failedCheck' ---
    failedCheckComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('failedCheck.stopped', globalClock.getTime());
    // the Routine "failedCheck" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var experimentInstructionsMaxDurationReached;
var _key_experimentInstructions_allKeys;
var experimentInstructionsMaxDuration;
var experimentInstructionsComponents;
function experimentInstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'experimentInstructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    experimentInstructionsClock.reset();
    routineTimer.reset();
    experimentInstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    text_experimentInstructions.setText((("INSTRUCTIONS\n\nIn this experiment, you will complete " + num_groups.toString()) + " blocks. Each block follows the same pattern:\n\n\n1. STUDY PHASE \u2013 You will see and hear a series of words. Your task is to study them carefully.\n\n2. FREE RECALL MEMORY TEST \u2013 You will then be asked to recall as many words as you can from the study phase.\n\nPress the [Spacebar] to continue."));
    key_experimentInstructions.keys = undefined;
    key_experimentInstructions.rt = undefined;
    _key_experimentInstructions_allKeys = [];
    psychoJS.experiment.addData('experimentInstructions.started', globalClock.getTime());
    experimentInstructionsMaxDuration = null
    // keep track of which components have finished
    experimentInstructionsComponents = [];
    experimentInstructionsComponents.push(text_experimentInstructions);
    experimentInstructionsComponents.push(key_experimentInstructions);
    
    experimentInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function experimentInstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'experimentInstructions' ---
    // get current time
    t = experimentInstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_experimentInstructions* updates
    if (t >= 0.0 && text_experimentInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_experimentInstructions.tStart = t;  // (not accounting for frame time here)
      text_experimentInstructions.frameNStart = frameN;  // exact frame index
      
      text_experimentInstructions.setAutoDraw(true);
    }
    
    
    // *key_experimentInstructions* updates
    if (t >= 0.0 && key_experimentInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_experimentInstructions.tStart = t;  // (not accounting for frame time here)
      key_experimentInstructions.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_experimentInstructions.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_experimentInstructions.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_experimentInstructions.clearEvents(); });
    }
    
    if (key_experimentInstructions.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_experimentInstructions.getKeys({keyList: ['space'], waitRelease: false});
      _key_experimentInstructions_allKeys = _key_experimentInstructions_allKeys.concat(theseKeys);
      if (_key_experimentInstructions_allKeys.length > 0) {
        key_experimentInstructions.keys = _key_experimentInstructions_allKeys[_key_experimentInstructions_allKeys.length - 1].name;  // just the last key pressed
        key_experimentInstructions.rt = _key_experimentInstructions_allKeys[_key_experimentInstructions_allKeys.length - 1].rt;
        key_experimentInstructions.duration = _key_experimentInstructions_allKeys[_key_experimentInstructions_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    experimentInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function experimentInstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'experimentInstructions' ---
    experimentInstructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('experimentInstructions.stopped', globalClock.getTime());
    key_experimentInstructions.stop();
    // the Routine "experimentInstructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var blockInfoMaxDurationReached;
var num_words_in_group;
var blockInfoMaxDuration;
var blockInfoComponents;
function blockInfoRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'blockInfo' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    blockInfoClock.reset(routineTimer.getTime());
    routineTimer.add(2.000000);
    blockInfoMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_blockInfo
    num_words_in_group = study_list[group_trial_idx].length;
    study_trial_idx = 0;
    math_trial_idx = 0;
    
    counter_blockInfo.setText((group_trial_idx + 1).toString());
    psychoJS.experiment.addData('blockInfo.started', globalClock.getTime());
    blockInfoMaxDuration = null
    // keep track of which components have finished
    blockInfoComponents = [];
    blockInfoComponents.push(counter_blockInfo);
    blockInfoComponents.push(header_blockInfo);
    blockInfoComponents.push(footer_blockInfo);
    
    blockInfoComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function blockInfoRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'blockInfo' ---
    // get current time
    t = blockInfoClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *counter_blockInfo* updates
    if (t >= 0.0 && counter_blockInfo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      counter_blockInfo.tStart = t;  // (not accounting for frame time here)
      counter_blockInfo.frameNStart = frameN;  // exact frame index
      
      counter_blockInfo.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (counter_blockInfo.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      counter_blockInfo.setAutoDraw(false);
    }
    
    
    // *header_blockInfo* updates
    if (t >= 0.0 && header_blockInfo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_blockInfo.tStart = t;  // (not accounting for frame time here)
      header_blockInfo.frameNStart = frameN;  // exact frame index
      
      header_blockInfo.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (header_blockInfo.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      header_blockInfo.setAutoDraw(false);
    }
    
    
    // *footer_blockInfo* updates
    if (t >= 0.0 && footer_blockInfo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      footer_blockInfo.tStart = t;  // (not accounting for frame time here)
      footer_blockInfo.frameNStart = frameN;  // exact frame index
      
      footer_blockInfo.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (footer_blockInfo.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      footer_blockInfo.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    blockInfoComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function blockInfoRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'blockInfo' ---
    blockInfoComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('blockInfo.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_blockInfo
    psychoJS.experiment.addData("group_trial_idx", group_trial_idx);
    psychoJS.experiment.addData("num_words_in_group", num_words_in_group);
    
    if (blockInfoMaxDurationReached) {
        blockInfoClock.add(blockInfoMaxDuration);
    } else {
        blockInfoClock.add(2.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var studyInstructionsMaxDurationReached;
var _key_studyInstructions_allKeys;
var studyInstructionsMaxDuration;
var studyInstructionsComponents;
function studyInstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'studyInstructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    studyInstructionsClock.reset();
    routineTimer.reset();
    studyInstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    key_studyInstructions.keys = undefined;
    key_studyInstructions.rt = undefined;
    _key_studyInstructions_allKeys = [];
    // Run 'Begin Routine' code from code_studyInstructions
    if (studyInstructions_shown) {
        console.log("Study instructions shown before");
        continueRoutine = false;
    } else {
        console.log("First time seeing study intructions");
        studyInstructions_shown = true;
    }
    console.log(studyInstructions_shown);
    
    psychoJS.experiment.addData('studyInstructions.started', globalClock.getTime());
    studyInstructionsMaxDuration = null
    // keep track of which components have finished
    studyInstructionsComponents = [];
    studyInstructionsComponents.push(text_studyInstructions);
    studyInstructionsComponents.push(key_studyInstructions);
    
    studyInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function studyInstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'studyInstructions' ---
    // get current time
    t = studyInstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_studyInstructions* updates
    if (t >= 0.0 && text_studyInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_studyInstructions.tStart = t;  // (not accounting for frame time here)
      text_studyInstructions.frameNStart = frameN;  // exact frame index
      
      text_studyInstructions.setAutoDraw(true);
    }
    
    
    // *key_studyInstructions* updates
    if (t >= 0.0 && key_studyInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_studyInstructions.tStart = t;  // (not accounting for frame time here)
      key_studyInstructions.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_studyInstructions.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_studyInstructions.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_studyInstructions.clearEvents(); });
    }
    
    if (key_studyInstructions.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_studyInstructions.getKeys({keyList: ['space'], waitRelease: false});
      _key_studyInstructions_allKeys = _key_studyInstructions_allKeys.concat(theseKeys);
      if (_key_studyInstructions_allKeys.length > 0) {
        key_studyInstructions.keys = _key_studyInstructions_allKeys[_key_studyInstructions_allKeys.length - 1].name;  // just the last key pressed
        key_studyInstructions.rt = _key_studyInstructions_allKeys[_key_studyInstructions_allKeys.length - 1].rt;
        key_studyInstructions.duration = _key_studyInstructions_allKeys[_key_studyInstructions_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    studyInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function studyInstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'studyInstructions' ---
    studyInstructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('studyInstructions.stopped', globalClock.getTime());
    key_studyInstructions.stop();
    // the Routine "studyInstructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var studyMaxDurationReached;
var current_stimulus;
var stimulus_word;
var studyMaxDuration;
var studyComponents;
function studyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'study' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    studyClock.reset();
    routineTimer.reset();
    studyMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_study
    current_stimulus = study_list[group_trial_idx][study_trial_idx];
    stimulus_word = stimuli.trialList[current_stimulus]["word"];
    
    stimuli_study.setText(stimulus_word);
    audio_study.setValue((("audio/" + stimulus_word) + ".mp3"));
    audio_study.setVolume(1.0);
    psychoJS.experiment.addData('study.started', globalClock.getTime());
    studyMaxDuration = null
    // keep track of which components have finished
    studyComponents = [];
    studyComponents.push(focusCross);
    studyComponents.push(stimuli_study);
    studyComponents.push(audio_study);
    
    studyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function studyRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'study' ---
    // get current time
    t = studyClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *focusCross* updates
    if (t >= 0.0 && focusCross.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      focusCross.tStart = t;  // (not accounting for frame time here)
      focusCross.frameNStart = frameN;  // exact frame index
      
      focusCross.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (focusCross.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      focusCross.setAutoDraw(false);
    }
    
    
    // *stimuli_study* updates
    if (t >= 0.2 && stimuli_study.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stimuli_study.tStart = t;  // (not accounting for frame time here)
      stimuli_study.frameNStart = frameN;  // exact frame index
      
      stimuli_study.setAutoDraw(true);
    }
    
    frameRemains = 0.2 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (stimuli_study.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      stimuli_study.setAutoDraw(false);
    }
    
    // start/stop audio_study
    if (t >= 0.1 && audio_study.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      audio_study.tStart = t;  // (not accounting for frame time here)
      audio_study.frameNStart = frameN;  // exact frame index
      
      audio_study.play();  // start the sound (it finishes automatically)
      audio_study.status = PsychoJS.Status.STARTED;
    }
    if (t >= (audio_study.getDuration() + audio_study.tStart)     && audio_study.status === PsychoJS.Status.STARTED) {
      audio_study.stop();  // stop the sound (if longer than duration)
      audio_study.status = PsychoJS.Status.FINISHED;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    studyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function studyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'study' ---
    studyComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('study.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_study
    psychoJS.experiment.addData("stimulus_word", stimuli.trialList[current_stimulus]["word"]);
    psychoJS.experiment.addData("stimulus_group", stimuli.trialList[current_stimulus]["group"]);
    psychoJS.experiment.addData("stimulus_id", current_stimulus);
    psychoJS.experiment.addData("study_trial_idx", study_trial_idx);
    psychoJS.experiment.addData("study_trial_tot", study_trial_tot);
    psychoJS.experiment.addData("group_trial_idx", group_trial_idx);
    try {
        psychoJS.experiment.addData("study_gof_rank", stimuli.trialList[current_stimulus]["gof_rank"]);
        psychoJS.experiment.addData("study_gof_score", stimuli.trialList[current_stimulus]["gof_score"]);
    } catch(e) {
    }
    study_trial_idx = (study_trial_idx + 1);
    study_trial_tot = (study_trial_tot + 1);
    
    audio_study.stop();  // ensure sound has stopped at end of Routine
    // the Routine "study" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var freeRecallInstructionsMaxDurationReached;
var _key_freeRecallInstructions_allKeys;
var freeRecallInstructionsMaxDuration;
var freeRecallInstructionsComponents;
function freeRecallInstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'freeRecallInstructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    freeRecallInstructionsClock.reset();
    routineTimer.reset();
    freeRecallInstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    key_freeRecallInstructions.keys = undefined;
    key_freeRecallInstructions.rt = undefined;
    _key_freeRecallInstructions_allKeys = [];
    // Run 'Begin Routine' code from code_freeRecallInstructions
    if (freeRecallInstructions_shown) {
        console.log("Free recall instructions shown before");
        continueRoutine = false;
    } else {
        console.log("First time seeing free recall intructions");
        freeRecallInstructions_shown = true;
    }
    console.log(freeRecallInstructions_shown);
    
    psychoJS.experiment.addData('freeRecallInstructions.started', globalClock.getTime());
    freeRecallInstructionsMaxDuration = null
    // keep track of which components have finished
    freeRecallInstructionsComponents = [];
    freeRecallInstructionsComponents.push(text_freeRecallInstructions);
    freeRecallInstructionsComponents.push(key_freeRecallInstructions);
    
    freeRecallInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function freeRecallInstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'freeRecallInstructions' ---
    // get current time
    t = freeRecallInstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_freeRecallInstructions* updates
    if (t >= 0.0 && text_freeRecallInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_freeRecallInstructions.tStart = t;  // (not accounting for frame time here)
      text_freeRecallInstructions.frameNStart = frameN;  // exact frame index
      
      text_freeRecallInstructions.setAutoDraw(true);
    }
    
    
    // *key_freeRecallInstructions* updates
    if (t >= 0.0 && key_freeRecallInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_freeRecallInstructions.tStart = t;  // (not accounting for frame time here)
      key_freeRecallInstructions.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_freeRecallInstructions.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_freeRecallInstructions.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_freeRecallInstructions.clearEvents(); });
    }
    
    if (key_freeRecallInstructions.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_freeRecallInstructions.getKeys({keyList: ['space'], waitRelease: false});
      _key_freeRecallInstructions_allKeys = _key_freeRecallInstructions_allKeys.concat(theseKeys);
      if (_key_freeRecallInstructions_allKeys.length > 0) {
        key_freeRecallInstructions.keys = _key_freeRecallInstructions_allKeys[_key_freeRecallInstructions_allKeys.length - 1].name;  // just the last key pressed
        key_freeRecallInstructions.rt = _key_freeRecallInstructions_allKeys[_key_freeRecallInstructions_allKeys.length - 1].rt;
        key_freeRecallInstructions.duration = _key_freeRecallInstructions_allKeys[_key_freeRecallInstructions_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    freeRecallInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function freeRecallInstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'freeRecallInstructions' ---
    freeRecallInstructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('freeRecallInstructions.stopped', globalClock.getTime());
    key_freeRecallInstructions.stop();
    // the Routine "freeRecallInstructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var testFreeRecallMaxDurationReached;
var free_recall_threshold;
var testFreeRecallMaxDuration;
var testFreeRecallComponents;
function testFreeRecallRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testFreeRecall' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    testFreeRecallClock.reset();
    routineTimer.reset();
    testFreeRecallMaxDurationReached = false;
    // update component parameters for each repeat
    textbox_freeRecall.setText('');
    textbox_freeRecall.refresh();
    // reset button_freeRecall to account for continued clicks & clear times on/off
    button_freeRecall.reset()
    // Run 'Begin Routine' code from code_recallTimer
    free_recall_threshold = 180;
    timer_freeRecall.setText(" ");
    
    psychoJS.experiment.addData('testFreeRecall.started', globalClock.getTime());
    testFreeRecallMaxDuration = null
    // keep track of which components have finished
    testFreeRecallComponents = [];
    testFreeRecallComponents.push(textbox_freeRecall);
    testFreeRecallComponents.push(button_freeRecall);
    testFreeRecallComponents.push(header_freeRecall);
    testFreeRecallComponents.push(timer_freeRecall);
    
    testFreeRecallComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var free_recall_time_left;
function testFreeRecallRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'testFreeRecall' ---
    // get current time
    t = testFreeRecallClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textbox_freeRecall* updates
    if (t >= 0.0 && textbox_freeRecall.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_freeRecall.tStart = t;  // (not accounting for frame time here)
      textbox_freeRecall.frameNStart = frameN;  // exact frame index
      
      textbox_freeRecall.setAutoDraw(true);
    }
    
    
    // *button_freeRecall* updates
    if (t >= 0 && button_freeRecall.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_freeRecall.tStart = t;  // (not accounting for frame time here)
      button_freeRecall.frameNStart = frameN;  // exact frame index
      
      button_freeRecall.setAutoDraw(true);
    }
    
    if (button_freeRecall.status === PsychoJS.Status.STARTED) {
      // check whether button_freeRecall has been pressed
      if (button_freeRecall.isClicked) {
        if (!button_freeRecall.wasClicked) {
          // store time of first click
          button_freeRecall.timesOn.push(button_freeRecall.clock.getTime());
          // store time clicked until
          button_freeRecall.timesOff.push(button_freeRecall.clock.getTime());
        } else {
          // update time clicked until;
          button_freeRecall.timesOff[button_freeRecall.timesOff.length - 1] = button_freeRecall.clock.getTime();
        }
        if (!button_freeRecall.wasClicked) {
          // end routine when button_freeRecall is clicked
          continueRoutine = false;
          
        }
        // if button_freeRecall is still clicked next frame, it is not a new click
        button_freeRecall.wasClicked = true;
      } else {
        // if button_freeRecall is clicked next frame, it is a new click
        button_freeRecall.wasClicked = false;
      }
    } else {
      // keep clock at 0 if button_freeRecall hasn't started / has finished
      button_freeRecall.clock.reset();
      // if button_freeRecall is clicked next frame, it is a new click
      button_freeRecall.wasClicked = false;
    }
    
    // *header_freeRecall* updates
    if (t >= 0.0 && header_freeRecall.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_freeRecall.tStart = t;  // (not accounting for frame time here)
      header_freeRecall.frameNStart = frameN;  // exact frame index
      
      header_freeRecall.setAutoDraw(true);
    }
    
    
    if (timer_freeRecall.status === PsychoJS.Status.STARTED){ // only update if being drawn
      timer_freeRecall.setText('', false);
    }
    
    // *timer_freeRecall* updates
    if (t >= 0.0 && timer_freeRecall.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      timer_freeRecall.tStart = t;  // (not accounting for frame time here)
      timer_freeRecall.frameNStart = frameN;  // exact frame index
      
      timer_freeRecall.setAutoDraw(true);
    }
    
    // Run 'Each Frame' code from code_recallTimer
    free_recall_time_left = util.round((free_recall_threshold - t));
    if ((t > free_recall_threshold)) {
        timer_freeRecall.setText(" ");
        continueRoutine = false;
    } else {
        if ((t > (free_recall_threshold - 15))) {
            timer_freeRecall.setText(`${free_recall_time_left} seconds remaining`);
        } else {
            if ((t > 150)) {
                timer_freeRecall.setText("Two and a half minutes have passed");
            } else {
                if ((t > 120)) {
                    timer_freeRecall.setText("Two minutes have passed");
                } else {
                    timer_freeRecall.setText(" ");
                }
            }
        }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testFreeRecallComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function testFreeRecallRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'testFreeRecall' ---
    testFreeRecallComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testFreeRecall.stopped', globalClock.getTime());
    // Run 'End Routine' code from codeFreeRecall
    psychoJS.experiment.addData("stimulus_group", stimuli.trialList[current_stimulus]["group"]);
    psychoJS.experiment.addData("group_trial_idx", group_trial_idx);
    group_trial_idx = (group_trial_idx + 1);
    
    psychoJS.experiment.addData('textbox_freeRecall.text',textbox_freeRecall.text)
    psychoJS.experiment.addData('button_freeRecall.numClicks', button_freeRecall.numClicks);
    psychoJS.experiment.addData('button_freeRecall.timesOn', button_freeRecall.timesOn);
    psychoJS.experiment.addData('button_freeRecall.timesOff', button_freeRecall.timesOff);
    // the Routine "testFreeRecall" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var recognitionInstructionsMaxDurationReached;
var _key_recognitionInstructions_allKeys;
var recognitionInstructionsMaxDuration;
var recognitionInstructionsComponents;
function recognitionInstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'recognitionInstructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    recognitionInstructionsClock.reset();
    routineTimer.reset();
    recognitionInstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    key_recognitionInstructions.keys = undefined;
    key_recognitionInstructions.rt = undefined;
    _key_recognitionInstructions_allKeys = [];
    psychoJS.experiment.addData('recognitionInstructions.started', globalClock.getTime());
    recognitionInstructionsMaxDuration = null
    // keep track of which components have finished
    recognitionInstructionsComponents = [];
    recognitionInstructionsComponents.push(key_recognitionInstructions);
    recognitionInstructionsComponents.push(textbox_recognitionInstructions);
    recognitionInstructionsComponents.push(header_recognitionInstuctions);
    recognitionInstructionsComponents.push(footer_recognitionInstructions);
    
    recognitionInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function recognitionInstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'recognitionInstructions' ---
    // get current time
    t = recognitionInstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_recognitionInstructions* updates
    if (t >= 0.0 && key_recognitionInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_recognitionInstructions.tStart = t;  // (not accounting for frame time here)
      key_recognitionInstructions.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_recognitionInstructions.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_recognitionInstructions.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_recognitionInstructions.clearEvents(); });
    }
    
    if (key_recognitionInstructions.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_recognitionInstructions.getKeys({keyList: ['space'], waitRelease: false});
      _key_recognitionInstructions_allKeys = _key_recognitionInstructions_allKeys.concat(theseKeys);
      if (_key_recognitionInstructions_allKeys.length > 0) {
        key_recognitionInstructions.keys = _key_recognitionInstructions_allKeys[_key_recognitionInstructions_allKeys.length - 1].name;  // just the last key pressed
        key_recognitionInstructions.rt = _key_recognitionInstructions_allKeys[_key_recognitionInstructions_allKeys.length - 1].rt;
        key_recognitionInstructions.duration = _key_recognitionInstructions_allKeys[_key_recognitionInstructions_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *textbox_recognitionInstructions* updates
    if (t >= 0.0 && textbox_recognitionInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_recognitionInstructions.tStart = t;  // (not accounting for frame time here)
      textbox_recognitionInstructions.frameNStart = frameN;  // exact frame index
      
      textbox_recognitionInstructions.setAutoDraw(true);
    }
    
    
    // *header_recognitionInstuctions* updates
    if (t >= 0.0 && header_recognitionInstuctions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_recognitionInstuctions.tStart = t;  // (not accounting for frame time here)
      header_recognitionInstuctions.frameNStart = frameN;  // exact frame index
      
      header_recognitionInstuctions.setAutoDraw(true);
    }
    
    
    // *footer_recognitionInstructions* updates
    if (t >= 0.0 && footer_recognitionInstructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      footer_recognitionInstructions.tStart = t;  // (not accounting for frame time here)
      footer_recognitionInstructions.frameNStart = frameN;  // exact frame index
      
      footer_recognitionInstructions.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    recognitionInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function recognitionInstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'recognitionInstructions' ---
    recognitionInstructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('recognitionInstructions.stopped', globalClock.getTime());
    key_recognitionInstructions.stop();
    // the Routine "recognitionInstructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var testRecognitionMaxDurationReached;
var current_recognition_stimulus;
var correct_answer;
var _key_recognition_allKeys;
var testRecognitionMaxDuration;
var testRecognitionComponents;
function testRecognitionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testRecognition' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    testRecognitionClock.reset();
    routineTimer.reset();
    testRecognitionMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_recognition
    var _pj;
    function _pj_snippets(container) {
        function in_es6(left, right) {
            if (((right instanceof Array) || ((typeof right) === "string"))) {
                return (right.indexOf(left) > (- 1));
            } else {
                if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                    return right.has(left);
                } else {
                    return (left in right);
                }
            }
        }
        container["in_es6"] = in_es6;
        return container;
    }
    _pj = {};
    _pj_snippets(_pj);
    current_recognition_stimulus = test_list[test_trial_idx];
    correct_answer = "not set";
    if (_pj.in_es6(current_recognition_stimulus, challenge_list)) {
        psychoJS.experiment.addData("is_lure", 1);
        correct_answer = ["1", "2"];
    } else {
        psychoJS.experiment.addData("is_lure", 0);
        correct_answer = ["3", "4"];
    }
    
    stimuli_recognition.setText(stimuli.trialList[current_recognition_stimulus]["word"]);
    key_recognition.keys = undefined;
    key_recognition.rt = undefined;
    _key_recognition_allKeys = [];
    psychoJS.experiment.addData('testRecognition.started', globalClock.getTime());
    testRecognitionMaxDuration = null
    // keep track of which components have finished
    testRecognitionComponents = [];
    testRecognitionComponents.push(focusCross_recognition);
    testRecognitionComponents.push(stimuli_recognition);
    testRecognitionComponents.push(tooltip_recognition);
    testRecognitionComponents.push(key_recognition);
    
    testRecognitionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function testRecognitionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'testRecognition' ---
    // get current time
    t = testRecognitionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *focusCross_recognition* updates
    if (t >= 0.0 && focusCross_recognition.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      focusCross_recognition.tStart = t;  // (not accounting for frame time here)
      focusCross_recognition.frameNStart = frameN;  // exact frame index
      
      focusCross_recognition.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (focusCross_recognition.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      focusCross_recognition.setAutoDraw(false);
    }
    
    
    // *stimuli_recognition* updates
    if (t >= 0.2 && stimuli_recognition.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stimuli_recognition.tStart = t;  // (not accounting for frame time here)
      stimuli_recognition.frameNStart = frameN;  // exact frame index
      
      stimuli_recognition.setAutoDraw(true);
    }
    
    
    // *tooltip_recognition* updates
    if (t >= 0.2 && tooltip_recognition.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tooltip_recognition.tStart = t;  // (not accounting for frame time here)
      tooltip_recognition.frameNStart = frameN;  // exact frame index
      
      tooltip_recognition.setAutoDraw(true);
    }
    
    
    // *key_recognition* updates
    if (t >= 0.2 && key_recognition.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_recognition.tStart = t;  // (not accounting for frame time here)
      key_recognition.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_recognition.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_recognition.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_recognition.clearEvents(); });
    }
    
    if (key_recognition.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_recognition.getKeys({keyList: ['1', '2', '3', '4'], waitRelease: true});
      _key_recognition_allKeys = _key_recognition_allKeys.concat(theseKeys);
      if (_key_recognition_allKeys.length > 0) {
        key_recognition.keys = _key_recognition_allKeys[_key_recognition_allKeys.length - 1].name;  // just the last key pressed
        key_recognition.rt = _key_recognition_allKeys[_key_recognition_allKeys.length - 1].rt;
        key_recognition.duration = _key_recognition_allKeys[_key_recognition_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testRecognitionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function testRecognitionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'testRecognition' ---
    testRecognitionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testRecognition.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_recognition
    var _pj;
    function _pj_snippets(container) {
        function in_es6(left, right) {
            if (((right instanceof Array) || ((typeof right) === "string"))) {
                return (right.indexOf(left) > (- 1));
            } else {
                if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                    return right.has(left);
                } else {
                    return (left in right);
                }
            }
        }
        container["in_es6"] = in_es6;
        return container;
    }
    _pj = {};
    _pj_snippets(_pj);
    psychoJS.experiment.addData("test_stimulus", stimuli.trialList[current_recognition_stimulus]["word"]);
    psychoJS.experiment.addData("test_stimulus_group", stimuli.trialList[current_recognition_stimulus]["group"]);
    psychoJS.experiment.addData("test_stimulus_id", current_recognition_stimulus);
    psychoJS.experiment.addData("test_trial_idx", test_trial_idx);
    try {
        psychoJS.experiment.addData("recognition_gof_rank", stimuli.trialList[current_recognition_stimulus]["gof_rank"]);
        psychoJS.experiment.addData("recognition_gof_score", stimuli.trialList[current_recognition_stimulus]["gof_score"]);
    } catch(e) {
        console.log(`No GOF data idx ${current_recognition_stimulus}`);
    }
    if (_pj.in_es6(key_recognition.keys[0], correct_answer)) {
        psychoJS.experiment.addData("recognition_correct", 1);
    } else {
        psychoJS.experiment.addData("recognition_correct", 0);
    }
    if (((key_recognition.keys[0] === "1") || (key_recognition.keys[0] === "4"))) {
        psychoJS.experiment.addData("recognition_sure", 1);
    } else {
        psychoJS.experiment.addData("recognition_sure", 0);
    }
    test_trial_idx = (test_trial_idx + 1);
    test_trial_tot = (test_trial_tot + 1);
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_recognition.corr, level);
    }
    psychoJS.experiment.addData('key_recognition.keys', key_recognition.keys);
    if (typeof key_recognition.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_recognition.rt', key_recognition.rt);
        psychoJS.experiment.addData('key_recognition.duration', key_recognition.duration);
        routineTimer.reset();
        }
    
    key_recognition.stop();
    // the Routine "testRecognition" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var attentionCheckMaxDurationReached;
var _key_attention_allKeys;
var attentionCheckMaxDuration;
var attentionCheckComponents;
function attentionCheckRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'attentionCheck' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    attentionCheckClock.reset();
    routineTimer.reset();
    attentionCheckMaxDurationReached = false;
    // update component parameters for each repeat
    key_attention.keys = undefined;
    key_attention.rt = undefined;
    _key_attention_allKeys = [];
    psychoJS.experiment.addData('attentionCheck.started', globalClock.getTime());
    attentionCheckMaxDuration = null
    // keep track of which components have finished
    attentionCheckComponents = [];
    attentionCheckComponents.push(focusCross_attention);
    attentionCheckComponents.push(stim_attention);
    attentionCheckComponents.push(text_attention);
    attentionCheckComponents.push(tooltip_instructions);
    attentionCheckComponents.push(key_attention);
    
    attentionCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function attentionCheckRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'attentionCheck' ---
    // get current time
    t = attentionCheckClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *focusCross_attention* updates
    if (t >= 0.0 && focusCross_attention.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      focusCross_attention.tStart = t;  // (not accounting for frame time here)
      focusCross_attention.frameNStart = frameN;  // exact frame index
      
      focusCross_attention.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (focusCross_attention.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      focusCross_attention.setAutoDraw(false);
    }
    
    
    // *stim_attention* updates
    if (t >= 0.2 && stim_attention.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stim_attention.tStart = t;  // (not accounting for frame time here)
      stim_attention.frameNStart = frameN;  // exact frame index
      
      stim_attention.setAutoDraw(true);
    }
    
    
    // *text_attention* updates
    if (t >= 0.2 && text_attention.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_attention.tStart = t;  // (not accounting for frame time here)
      text_attention.frameNStart = frameN;  // exact frame index
      
      text_attention.setAutoDraw(true);
    }
    
    
    // *tooltip_instructions* updates
    if (t >= 0.2 && tooltip_instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tooltip_instructions.tStart = t;  // (not accounting for frame time here)
      tooltip_instructions.frameNStart = frameN;  // exact frame index
      
      tooltip_instructions.setAutoDraw(true);
    }
    
    
    // *key_attention* updates
    if (t >= 0.1 && key_attention.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_attention.tStart = t;  // (not accounting for frame time here)
      key_attention.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_attention.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_attention.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_attention.clearEvents(); });
    }
    
    if (key_attention.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_attention.getKeys({keyList: ['1', '2', '3', '4', 'p'], waitRelease: true});
      _key_attention_allKeys = _key_attention_allKeys.concat(theseKeys);
      if (_key_attention_allKeys.length > 0) {
        key_attention.keys = _key_attention_allKeys.map((key) => key.name);  // storing all keys
        key_attention.rt = _key_attention_allKeys.map((key) => key.rt);
        key_attention.duration = _key_attention_allKeys.map((key) => key.duration);
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    attentionCheckComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function attentionCheckRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'attentionCheck' ---
    attentionCheckComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('attentionCheck.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_attention.corr, level);
    }
    psychoJS.experiment.addData('key_attention.keys', key_attention.keys);
    if (typeof key_attention.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_attention.rt', key_attention.rt);
        psychoJS.experiment.addData('key_attention.duration', key_attention.duration);
        routineTimer.reset();
        }
    
    key_attention.stop();
    // the Routine "attentionCheck" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var reflectionsStrategyMaxDurationReached;
var reflectionsStrategyMaxDuration;
var reflectionsStrategyComponents;
function reflectionsStrategyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reflectionsStrategy' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    reflectionsStrategyClock.reset();
    routineTimer.reset();
    reflectionsStrategyMaxDurationReached = false;
    // update component parameters for each repeat
    textbox_reflectionStrategy.setText('');
    textbox_reflectionStrategy.refresh();
    // reset button_reclectionStrategy to account for continued clicks & clear times on/off
    button_reclectionStrategy.reset()
    psychoJS.experiment.addData('reflectionsStrategy.started', globalClock.getTime());
    reflectionsStrategyMaxDuration = null
    // keep track of which components have finished
    reflectionsStrategyComponents = [];
    reflectionsStrategyComponents.push(header_reflectionStrategy);
    reflectionsStrategyComponents.push(textbox_reflectionStrategy);
    reflectionsStrategyComponents.push(button_reclectionStrategy);
    
    reflectionsStrategyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function reflectionsStrategyRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'reflectionsStrategy' ---
    // get current time
    t = reflectionsStrategyClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *header_reflectionStrategy* updates
    if (t >= 0.4 && header_reflectionStrategy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_reflectionStrategy.tStart = t;  // (not accounting for frame time here)
      header_reflectionStrategy.frameNStart = frameN;  // exact frame index
      
      header_reflectionStrategy.setAutoDraw(true);
    }
    
    
    // *textbox_reflectionStrategy* updates
    if (t >= 0.4 && textbox_reflectionStrategy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_reflectionStrategy.tStart = t;  // (not accounting for frame time here)
      textbox_reflectionStrategy.frameNStart = frameN;  // exact frame index
      
      textbox_reflectionStrategy.setAutoDraw(true);
    }
    
    
    // *button_reclectionStrategy* updates
    if (t >= 0.4 && button_reclectionStrategy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_reclectionStrategy.tStart = t;  // (not accounting for frame time here)
      button_reclectionStrategy.frameNStart = frameN;  // exact frame index
      
      button_reclectionStrategy.setAutoDraw(true);
    }
    
    if (button_reclectionStrategy.status === PsychoJS.Status.STARTED) {
      // check whether button_reclectionStrategy has been pressed
      if (button_reclectionStrategy.isClicked) {
        if (!button_reclectionStrategy.wasClicked) {
          // store time of first click
          button_reclectionStrategy.timesOn.push(button_reclectionStrategy.clock.getTime());
          // store time clicked until
          button_reclectionStrategy.timesOff.push(button_reclectionStrategy.clock.getTime());
        } else {
          // update time clicked until;
          button_reclectionStrategy.timesOff[button_reclectionStrategy.timesOff.length - 1] = button_reclectionStrategy.clock.getTime();
        }
        if (!button_reclectionStrategy.wasClicked) {
          // end routine when button_reclectionStrategy is clicked
          continueRoutine = false;
          
        }
        // if button_reclectionStrategy is still clicked next frame, it is not a new click
        button_reclectionStrategy.wasClicked = true;
      } else {
        // if button_reclectionStrategy is clicked next frame, it is a new click
        button_reclectionStrategy.wasClicked = false;
      }
    } else {
      // keep clock at 0 if button_reclectionStrategy hasn't started / has finished
      button_reclectionStrategy.clock.reset();
      // if button_reclectionStrategy is clicked next frame, it is a new click
      button_reclectionStrategy.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    reflectionsStrategyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function reflectionsStrategyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'reflectionsStrategy' ---
    reflectionsStrategyComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('reflectionsStrategy.stopped', globalClock.getTime());
    psychoJS.experiment.addData('textbox_reflectionStrategy.text',textbox_reflectionStrategy.text)
    psychoJS.experiment.addData('button_reclectionStrategy.numClicks', button_reclectionStrategy.numClicks);
    psychoJS.experiment.addData('button_reclectionStrategy.timesOn', button_reclectionStrategy.timesOn);
    psychoJS.experiment.addData('button_reclectionStrategy.timesOff', button_reclectionStrategy.timesOff);
    // the Routine "reflectionsStrategy" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var reflectionsOtherMaxDurationReached;
var reflectionsOtherMaxDuration;
var reflectionsOtherComponents;
function reflectionsOtherRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reflectionsOther' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    reflectionsOtherClock.reset();
    routineTimer.reset();
    reflectionsOtherMaxDurationReached = false;
    // update component parameters for each repeat
    textbox_reflectionOther.setText('');
    textbox_reflectionOther.refresh();
    // reset button_reflectionOther to account for continued clicks & clear times on/off
    button_reflectionOther.reset()
    psychoJS.experiment.addData('reflectionsOther.started', globalClock.getTime());
    reflectionsOtherMaxDuration = null
    // keep track of which components have finished
    reflectionsOtherComponents = [];
    reflectionsOtherComponents.push(header_reflectionOther);
    reflectionsOtherComponents.push(textbox_reflectionOther);
    reflectionsOtherComponents.push(button_reflectionOther);
    
    reflectionsOtherComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function reflectionsOtherRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'reflectionsOther' ---
    // get current time
    t = reflectionsOtherClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *header_reflectionOther* updates
    if (t >= 0.3 && header_reflectionOther.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      header_reflectionOther.tStart = t;  // (not accounting for frame time here)
      header_reflectionOther.frameNStart = frameN;  // exact frame index
      
      header_reflectionOther.setAutoDraw(true);
    }
    
    
    // *textbox_reflectionOther* updates
    if (t >= 0.3 && textbox_reflectionOther.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_reflectionOther.tStart = t;  // (not accounting for frame time here)
      textbox_reflectionOther.frameNStart = frameN;  // exact frame index
      
      textbox_reflectionOther.setAutoDraw(true);
    }
    
    
    // *button_reflectionOther* updates
    if (t >= 0.3 && button_reflectionOther.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_reflectionOther.tStart = t;  // (not accounting for frame time here)
      button_reflectionOther.frameNStart = frameN;  // exact frame index
      
      button_reflectionOther.setAutoDraw(true);
    }
    
    if (button_reflectionOther.status === PsychoJS.Status.STARTED) {
      // check whether button_reflectionOther has been pressed
      if (button_reflectionOther.isClicked) {
        if (!button_reflectionOther.wasClicked) {
          // store time of first click
          button_reflectionOther.timesOn.push(button_reflectionOther.clock.getTime());
          // store time clicked until
          button_reflectionOther.timesOff.push(button_reflectionOther.clock.getTime());
        } else {
          // update time clicked until;
          button_reflectionOther.timesOff[button_reflectionOther.timesOff.length - 1] = button_reflectionOther.clock.getTime();
        }
        if (!button_reflectionOther.wasClicked) {
          // end routine when button_reflectionOther is clicked
          continueRoutine = false;
          
        }
        // if button_reflectionOther is still clicked next frame, it is not a new click
        button_reflectionOther.wasClicked = true;
      } else {
        // if button_reflectionOther is clicked next frame, it is a new click
        button_reflectionOther.wasClicked = false;
      }
    } else {
      // keep clock at 0 if button_reflectionOther hasn't started / has finished
      button_reflectionOther.clock.reset();
      // if button_reflectionOther is clicked next frame, it is a new click
      button_reflectionOther.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    reflectionsOtherComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function reflectionsOtherRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'reflectionsOther' ---
    reflectionsOtherComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('reflectionsOther.stopped', globalClock.getTime());
    psychoJS.experiment.addData('textbox_reflectionOther.text',textbox_reflectionOther.text)
    psychoJS.experiment.addData('button_reflectionOther.numClicks', button_reflectionOther.numClicks);
    psychoJS.experiment.addData('button_reflectionOther.timesOn', button_reflectionOther.timesOn);
    psychoJS.experiment.addData('button_reflectionOther.timesOff', button_reflectionOther.timesOff);
    // the Routine "reflectionsOther" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var debriefMaxDurationReached;
var _key_debriefing_allKeys;
var debriefMaxDuration;
var debriefComponents;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'debrief' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    debriefClock.reset();
    routineTimer.reset();
    debriefMaxDurationReached = false;
    // update component parameters for each repeat
    key_debriefing.keys = undefined;
    key_debriefing.rt = undefined;
    _key_debriefing_allKeys = [];
    psychoJS.experiment.addData('debrief.started', globalClock.getTime());
    debriefMaxDuration = null
    // keep track of which components have finished
    debriefComponents = [];
    debriefComponents.push(text_debrief);
    debriefComponents.push(key_debriefing);
    
    debriefComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function debriefRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'debrief' ---
    // get current time
    t = debriefClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_debrief* updates
    if (t >= 0.0 && text_debrief.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_debrief.tStart = t;  // (not accounting for frame time here)
      text_debrief.frameNStart = frameN;  // exact frame index
      
      text_debrief.setAutoDraw(true);
    }
    
    
    // *key_debriefing* updates
    if (t >= 0.0 && key_debriefing.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_debriefing.tStart = t;  // (not accounting for frame time here)
      key_debriefing.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_debriefing.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_debriefing.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_debriefing.clearEvents(); });
    }
    
    if (key_debriefing.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_debriefing.getKeys({keyList: ['space'], waitRelease: false});
      _key_debriefing_allKeys = _key_debriefing_allKeys.concat(theseKeys);
      if (_key_debriefing_allKeys.length > 0) {
        key_debriefing.keys = _key_debriefing_allKeys[_key_debriefing_allKeys.length - 1].name;  // just the last key pressed
        key_debriefing.rt = _key_debriefing_allKeys[_key_debriefing_allKeys.length - 1].rt;
        key_debriefing.duration = _key_debriefing_allKeys[_key_debriefing_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    debriefComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function debriefRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'debrief' ---
    debriefComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('debrief.stopped', globalClock.getTime());
    key_debriefing.stop();
    // the Routine "debrief" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var endScreenMaxDurationReached;
var _key_endScreen_allKeys;
var endScreenMaxDuration;
var endScreenComponents;
function endScreenRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'endScreen' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    endScreenClock.reset(routineTimer.getTime());
    routineTimer.add(5.000000);
    endScreenMaxDurationReached = false;
    // update component parameters for each repeat
    key_endScreen.keys = undefined;
    key_endScreen.rt = undefined;
    _key_endScreen_allKeys = [];
    psychoJS.experiment.addData('endScreen.started', globalClock.getTime());
    endScreenMaxDuration = null
    // keep track of which components have finished
    endScreenComponents = [];
    endScreenComponents.push(text_endScreen);
    endScreenComponents.push(key_endScreen);
    
    endScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function endScreenRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'endScreen' ---
    // get current time
    t = endScreenClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_endScreen* updates
    if (t >= 0.0 && text_endScreen.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_endScreen.tStart = t;  // (not accounting for frame time here)
      text_endScreen.frameNStart = frameN;  // exact frame index
      
      text_endScreen.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_endScreen.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_endScreen.setAutoDraw(false);
    }
    
    
    // *key_endScreen* updates
    if (t >= 0.0 && key_endScreen.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_endScreen.tStart = t;  // (not accounting for frame time here)
      key_endScreen.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_endScreen.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_endScreen.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_endScreen.clearEvents(); });
    }
    
    frameRemains = 0.0 + 5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (key_endScreen.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      key_endScreen.status = PsychoJS.Status.FINISHED;
        }
      
    if (key_endScreen.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_endScreen.getKeys({keyList: ['y', 'n', 'left', 'right', 'space'], waitRelease: false});
      _key_endScreen_allKeys = _key_endScreen_allKeys.concat(theseKeys);
      if (_key_endScreen_allKeys.length > 0) {
        key_endScreen.keys = _key_endScreen_allKeys[_key_endScreen_allKeys.length - 1].name;  // just the last key pressed
        key_endScreen.rt = _key_endScreen_allKeys[_key_endScreen_allKeys.length - 1].rt;
        key_endScreen.duration = _key_endScreen_allKeys[_key_endScreen_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    endScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function endScreenRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'endScreen' ---
    endScreenComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('endScreen.stopped', globalClock.getTime());
    key_endScreen.stop();
    if (endScreenMaxDurationReached) {
        endScreenClock.add(endScreenMaxDuration);
    } else {
        endScreenClock.add(5.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
