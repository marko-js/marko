// tags/child-press.marko
const $input_onPress__script = _script_patch("b0 d", ($scope) => _on($scope.a, "click", $scope.d));

// tags/show-await.marko
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $onPress = ($scope) => function(event) {
	event.target.textContent = "pressed:" + $scope._.e;
};
_resumed.c0 = $onPress;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a3");
const $p = /*@__PURE__*/ _fill_let("a2", 6, $if_content__p);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
