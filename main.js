(function(Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('The evel extension must be run unsandboxed');
  }

  class Evel {
    getInfo() {
      return {
        id: 'evel',
        name: 'Evel',
        blocks: [
          {
            opcode: 'runJS',
            blockType: Scratch.BlockType.COMMAND,
            text: 'run js [CODE]',
            arguments: {
              CODE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'alert("Hello from Evel!")'
              }
            }
          }
        ]
      };
    }

    runJS(args) {
      // Runs the argument code unsandboxed
      const code = args.CODE;
      try {
        // Use Function constructor to run unsandboxed JS code
        (new Function(code))();
      } catch (e) {
        console.error('Evel JS error:', e);
      }
    }
  }

  Scratch.extensions.register(new Evel());
})(Scratch);
