// tags/label.marko
const $input_onRead__script = _script_patch(_filled_id("b0 c"), ($scope) => console.log("run", $scope.c()));

// template.marko
const $read = ($scope) => () => $scope.d;
_resumed[_filled_id("a0 d")] = $read;
