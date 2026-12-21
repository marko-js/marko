// tags/counter-box/index.marko
const $input_onA__OR__input_onB__OR__mode__script = _script_patch(_filled_id("b0 f g"), ($scope) => _on($scope.c, "click", $scope.h === "a" ? $scope.f : $scope.g));
const $input_onA__OR__input_onB__OR__mode = /*@__PURE__*/ _or_setup("b3", 8, ($scope) => {
	_return_change($scope, $scope.h === "a" ? $scope.f : $scope.g);
	$input_onA__OR__input_onB__OR__mode__script($scope);
}, 2);
const $mode = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.a, $scope.h);
	_return($scope, $scope.h);
	$input_onA__OR__input_onB__OR__mode($scope);
}));
const $setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$mode($scope, "b");
}));

// template.marko
const $if_content__setup__script = _script("a3", ($scope) => _on($scope.c, "click", function() {
	_var_change($scope.a, 5);
}));
const $if_content__count = _var_resume("a2", ($scope, count) => {});
const $last = _let(6, ($scope) => _text($scope.b, $scope.g));
const $onB = ($scope) => function(v) {
	$last($scope._, $scope._.f + "b" + v);
};
const $onA = ($scope) => function(v) {
	$last($scope._, $scope._.f + "a" + v);
};
_resumed[_filled_id("a1 ^f")] = $onB;
_resumed[_filled_id("a0 ^f")] = $onA;
