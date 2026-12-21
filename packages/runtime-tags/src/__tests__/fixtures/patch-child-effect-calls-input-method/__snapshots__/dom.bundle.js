// tags/label.marko
const $input__script = _script_patch(_filled_id("b0 b"), ($scope) => console.log("run", $scope.b.get()));

// template.marko
const $getTitle = ($scope) => () => $scope.d;
_resumed[_filled_id("a0 d")] = $getTitle;
