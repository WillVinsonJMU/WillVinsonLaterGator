//  take a look at the expected behavior for Part 1 here: https://youtu.be/WH2TbnkirpQ
//
// assume you have access to 2 provided functions:
// 1. later(targetQuery, callback) finds a valediction that is appropriate for a targetQuery.
//    targetQuery: to whom you'd like to offer an appropriate valediction (https://en.wikipedia.org/wiki/Valediction)
//                  (if it is a substring of a known target, the corresponding valediction will be provided,
//                   otherwise a random one will be selected)
//    callback: function that you want later to call with the valediction result when it's ready.
//              this function will be called with the following argument:
//        result: an object with the keys:
//            target: to whom the result is intended to go
//            valediction: what to say to the target
// 2. options(callback, query) finds all known valediction targets or those that include the substring specified in query, if it's provided.
//    callback: function that you want options to call with the known valediction targets, when they're ready.
//              this function will be called with the following argument:
//        keys: an array of known valediction targets
//    query: a constraint on which valediction targets to include. Only those of which query is a substring will be included.

const input = document.getElementById("target");
const output = document.querySelector("output");
const list = document.querySelector("ul");

input.addEventListener("keydown", (ev) => {
  console.debug("keydown", ev.key);
  if (ev.key === "Enter") {
    console.log("Enter detected. current value:", input.value);

    list.innerHTML = "";

    const showTargets = (keys) => {
      console.log("Found targets:", keys);

      if (!keys || keys.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No matching valediction targets found.";
        list.appendChild(li);
        return;
      }

      keys.forEach((target) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.textContent = target;
        btn.addEventListener("click", () => {
          later(target, (result) => {
            setOutput(result);
          });
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
    };

    const query = input.value.trim();
    if (query) {
      options(showTargets, query);
    } else {
      options(showTargets); 
    }
  }
});

const setOutput = (result) => {
  console.log("setOutput", result);
  output.textContent = `${result.valediction}, ${result.target}`;
};
