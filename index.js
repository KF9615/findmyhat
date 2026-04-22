import PromptSync from "prompt-sync";
const prompt = PromptSync({ sigint: true });
import chalk from "chalk";

// * Game elements/assets constants
const HAT = "^";
const HOLE = "O";
const GRASS = chalk.green("░");
const PLAYER = chalk.red( "*");

// *  UP / DOWN / LEFT / RIGHT / QUIT (DEFAULT) keyboard constants
const UP = "W";
const DOWN = "S";
const LEFT = "A";
const RIGHT = "D";
const QUIT = "Q";


// * MSG_UP / MSG_DOWN / MSG_LEFT / MSG_RIGHT / MSG_ QUIT / MSG_INVALID message constants
const FEEDBACK_UP = "You moved up.";
const FEEDBACK_DOWN = "You moved down.";
const FEEDBACK_LEFT = "You moved left.";
const FEEDBACK_RIGHT = "You moved right.";
const FEEDBACK_QUIT = "You have quit the game.";
const FEEDBACK_INVALID = "Invalid entry";

// * WIN / LOSE / OUT / QUIT messages constants
const FEEDBACK_WIN_MSG = "Congratulations, you found the hat, GOOD JOB!!!";
const FEEDBACK_LOSE_MSG = "You fell into a hole. Game over X(";
const FEEDBACK_OUT_MSG = "You stepped out of the platform. Game over :( ";
const FEEDBACK_QUIT_MSG = "You quit the game. Thank you for playing :>";


// * MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = .2;

class Field {
  score = 0;
  playerRow = 0;
  playerCol = 0;

  // * constructor, a built-in method of a class (invoked when an object of a class is instantiated)
  constructor(field = [[]]) {
    this.field = field;
    this.gamePlay = false;

  }

  // * generateField is a static method, returning a 2D array of the fields
  static generateField(rows, cols, percentage) {
    const map = [[]];

    for (let i = 0; i < rows; i++) {
      map[i] = [];

      for (let j = 0; j < cols; j++) {
        map[i][j] = Math.random() > PERCENT ? GRASS : HOLE; // ~ 80% GRASS 20% HOLE
      }

    }

    return map;

  }

  // * welcomeMessage is a static method, displays a string
  static welcomeMsg(msg) {
    console.log(msg);
  }

  //*setHat positions the hat along a random x and y position within field array

  setHat() {
    const x = Math.floor(Math.random() * (ROWS - 1)) + 1; // establish a random position of X in the field
    const y = Math.floor(Math.random() * (COLS - 1)) + 1;// establish a random postion of Y in the field
    this.field[x][y] = HAT; // set the HAT along the derived random position this.field[x][y]
  }

  //* printField displays the updated status of the field position
  printField() {
    this.field.forEach(row => console.log(row.join('')));
  }

  // * updateMove displays the move (key) entered by the user
  updateMove(direction) {
    this.lastMove = direction;
    console.log(direction);
  }

  // * updateGame Assessment Challenge
  updateGame() {
    this.field[this.playerRow][this.playerCol] = GRASS;

    switch (this.lastMove) {
      case UP:
        this.playerRow--;
        break;

      case DOWN:
        this.playerRow++;
        break;

      case LEFT:
        this.playerCol--;
        break;

      case RIGHT:
        this.playerCol++;
        break;

    }

    // If player moves out of the map, end the game
    if (
      this.playerRow < 0 || this.playerRow >= this.field.length || this.playerCol < 0 ||
      this.playerCol >= this.field[0].length
    ) {
      console.log(FEEDBACK_OUT_MSG);
      this.#end();
      return;
    }

    // If player move to hole, hat, grass
    const pos = this.field[this.playerRow][this.playerCol];

    switch (pos) {
      case HOLE:
        console.log(FEEDBACK_LOSE_MSG);
        this.#end();
        return;

      case HAT:
        console.log(FEEDBACK_WIN_MSG);
        this.#end();
        return;

      case GRASS:
        this.field[this.playerRow][this.playerCol] = PLAYER;
        break;
    }
  }

  //  * start() a public method of the class to start the game
  start() {

    this.gamePlay = true;
    this.field[0][0] = PLAYER;
    this.setHat();

    while (this.gamePlay) {
      this.printField();

      const input = prompt("Enter (w)up, (s)down, (a)left, (d)right. Press (q) to quit: ");
      let flagInvalid = false;
      let feedback = "";


      switch (input.toUpperCase()) {
        case UP:
          feedback = FEEDBACK_UP;
          break;

        case DOWN:
          feedback = FEEDBACK_DOWN;
          break;

        case LEFT:
          feedback = FEEDBACK_LEFT;
          break;

        case RIGHT:
          feedback = FEEDBACK_RIGHT;
          break;

        case QUIT:
          feedback = FEEDBACK_QUIT;
          this.#end();
          break;

        default:
          feedback = FEEDBACK_INVALID;
          flagInvalid = true;
          break;

      }

      this.updateMove(input.toUpperCase());

      if (!flagInvalid) {
        this.updateGame();
      }
    }
  }

  #end() {
    this.gamePlay = false;
    // gamefield.#end(), this is not allowed. it is a private method
  }
}

// * Generate a new field - using Field's static method: generateField
const createField = Field.generateField(ROWS, COLS, PERCENT);

// * Generate a welcome message
Field.welcomeMsg("\n****** WELCOME TO FIND YOUR HAT ******\n");


// * Create a new instance of the game
const gameField = new Field(createField);


// * Invoke method start(...) from the instance of game object
gameField.start();