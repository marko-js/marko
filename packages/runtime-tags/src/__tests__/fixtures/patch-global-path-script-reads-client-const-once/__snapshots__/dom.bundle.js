// template.marko
const $if_content__text__$global_user_name = _fill_global(/*@__PURE__*/ _global_path("a1"), /*@__PURE__*/ _global_or(0, _script_patch("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.user.name, $scope._.h);
})), "user", "name", 0);
const $if_content__text = /*@__PURE__*/ _if_closure(1, 0, $if_content__text__$global_user_name);
const $if_content__setup = $if_content__text;
const $text = /*@__PURE__*/ _const(7, $if_content__text);
const $input_label__OR__count = /*@__PURE__*/ _or_setup("a4", 6, ($scope) => $text($scope, $scope.e + $scope.f));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, $input_label__OR__count));
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = _fill("a3", /*@__PURE__*/ _let(8, ($scope) => $if($scope, $scope.i ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
