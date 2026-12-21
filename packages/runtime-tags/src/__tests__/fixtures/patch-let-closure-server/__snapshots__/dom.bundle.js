// tags/show-count.marko
const $input_value = ($scope, input_value) => _text($scope.a, input_value);

// template.marko
const $if_content__if = /*@__PURE__*/ _if(1, "<b>zero</b>");
const $if_content__count__script = _script("a6", ($scope) => document.body.dataset.count = String($scope.f));
const $if_content__count = /*@__PURE__*/ _fill_let_change("a11", 5, ($scope) => {
	$input_value($scope.a, $scope.f);
	_text($scope.d, $scope.f);
	$if_content__if($scope, $scope.f === 0 ? 0 : 1);
	$if_content__count__script($scope);
});
const $if_content__input_start__OR__handler = /*@__PURE__*/ _or_setup("a13", 4, ($scope) => $if_content__count($scope, $scope._._.h, $scope._._.l));
const $if_content__setup__script = _script("a5", ($scope) => _on($scope.c, "click", function() {
	$if_content__count($scope, +$scope.f + 1);
}));
const $if_content__handler = /*@__PURE__*/ _closure_get_setup("a8", 14, $if_content__input_start__OR__handler, ($scope) => $scope._._);
const $handler3 = /*@__PURE__*/ _const(11, /* @__PURE__ */ _closure($if_content__handler));
const $mode = /*@__PURE__*/ _fill("a9", /*@__PURE__*/ _let(8, ($scope) => $handler3($scope, $scope.i === "a" ? $handler($scope) : $handler2($scope))));
const $lastA = _let(9, ($scope) => _text($scope.b, $scope.j));
const $lastB = _let(10, ($scope) => _text($scope.c, $scope.k));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$mode($scope, "b");
}));
const $handler2 = ($scope) => (n) => {
	$lastB($scope, n);
};
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed.a1 = $handler2;
_resumed.a0 = $handler;
