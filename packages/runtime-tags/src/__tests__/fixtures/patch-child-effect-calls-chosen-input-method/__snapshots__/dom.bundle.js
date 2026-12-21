// tags/label.marko
const $input__script = _script_patch(_filled_id("b0 b"), ($scope) => console.log("run", $scope.b.get()));

// template.marko
const $up = ($scope) => () => "U" + $scope.d;
const $low = ($scope) => () => "l" + $scope.d;
_resumed[_filled_id("a0 d")] = $up;
_resumed[_filled_id("a1 d")] = $low;
