export const guide = [
  ["present-simple", "Habits and facts", "She works from home.", "She doesn't work on Fridays.", "Does she work here?"],
  ["past-simple", "Finished events", "We went home.", "We didn't go home.", "Did you go home?"],
  ["present-continuous", "Actions in progress", "I am reading.", "I'm not reading.", "Are you reading?"],
  ["future-will", "Predictions and decisions", "I'll call tomorrow.", "I won't call today.", "Will you call tomorrow?"],
  ["present-perfect", "Past events connected to now", "She has finished.", "She hasn't finished.", "Has she finished?"],
  ["past-perfect", "Events before a past point", "They had left by noon.", "They hadn't left by noon.", "Had they left by noon?"],
  ["future-perfect", "Completion by a future point", "We will have arrived by noon.", "We won't have arrived by noon.", "Will we have arrived by noon?"],
  ["present-perfect-continuous", "Activity continuing up to now", "It has been raining.", "It hasn't been raining.", "Has it been raining?"],
  ["past-perfect-continuous", "Activity leading up to a past point", "I had been working all day.", "I hadn't been working.", "Had you been working?"],
  ["future-perfect-continuous", "Duration up to a future point", "We will have been traveling for hours by then.", "We won't have been traveling long.", "Will we have been traveling for hours?"],
];
export const tenseName = (id: string) => id.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
