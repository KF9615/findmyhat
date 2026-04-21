import PromptSync from "prompt-sync";
const prompt = PromptSync({ sigint: true });

// * Game elements/assets constants
const HAT = "^";
const HOLE = "O";
const GRASS = "░";
const PLAYER = "*";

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
const FEEDBACK_WIN_MSG = "Congratulations, you won!";
const FEEDBACK_LOSE_MSG = "You fell into a hole. Game over.";
const FEEDBACK_OUT_MSG = "You stepped out of the platform. Game over.";
const FEEDBACK_QUIT_MSG = "You quit the game. Thank you for playing.";


// * MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = .2;

class Field {

  // * constructor, a built-in method of a class (invoked when an object of a class is instantiated)
  constructor(Field = [[]]) {
    this.field = Field;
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

    setHat(){
    const x = Math.floor(Math.random() * (ROWS -1)) + 1; // establish a random position of X in the field
    const y = Math.floor(Math.random() * (COLS -1)) + 1;// establish a random postion of Y in the field
    this.field[x][y] = HAT; // set the HAT along the derived random position this.field[x][y]
  }

  //* printField displays the updated status of the field position
  printField(){
    this.field.forEach(row => console.log(row.join('')));
  }

  // * updateMove displays the move (key) entered by the user
  updateMove(direction){
    console.log(direction);
  }

  // !! TODO: updateGame Assessment Challenge
  updateGame() {
    // check the following conditions:
    //1. whether the player fell into the hole, end the game
    //2.  whether the player moved out of the map, end the game
    //3. whether thr player moved to the map, wins the game
    //4. whether the player moved to a grass spot continue the game
   
  }

  //  * start() a public method of the class to start the game
  start() {

    this.gamePlay = true;
    this.field[0][0] = PLAYER;
    this.setHat();

    while (this.gamePlay) {
       this.printField();

      const input = prompt("Enter (w)up, (s)down, (a)left, (d) right. Press (q) to quit.");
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

      this.updateMove(feedback);

      if
        (!flagInvalid) {
        this.updateGame();
        console.log(this.field)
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

// * Generate aa welcome message
Field.welcomeMsg("****** WELCOME TO FIND YOUR HAT ******\n");


// * Create a new instance of the game
const gameField = new Field(createField);
console.log(createField);

// * Invoke method start(...) from the instance of game object
gameField.start();