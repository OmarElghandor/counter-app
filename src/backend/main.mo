actor {
  var count = 0;

  public query ({ caller }) func getCount() : async Int {
    count;
  };

  public shared ({ caller }) func increment() : async Int {
    count += 1;
    count;
  };

  public shared ({ caller }) func decrement() : async Int {
    count -= 1;
    count;
  };

  public shared ({ caller }) func reset() : async Int {
    count := 0;
    count;
  };
};
