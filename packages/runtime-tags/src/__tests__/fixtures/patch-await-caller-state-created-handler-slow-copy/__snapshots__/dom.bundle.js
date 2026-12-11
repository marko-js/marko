// tags/show-await.marko
const $await_content__input_onPress__script = _script_patch("b0 ^e", ($scope) => _on($scope.a, "click", $scope._.e));
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a4");
const $p = /*@__PURE__*/ _fill_let("a3", 6, $if_content__p);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $onPress(event) {
	event.target.textContent = "pressed";
}
_resumed.a0 = $onPress;
