// template.marko
const $if_content__text__$global_user_name = _fill_global_script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.user.name, $scope._.h);
}, 0, "user", "name", _global_path);
const $if_content__text = /*@__PURE__*/ _if_closure(1, 0, $if_content__text__$global_user_name);
const $if_content__setup = $if_content__text;
const $text = /*@__PURE__*/ _const(7, $if_content__text);
const $input_label__OR__count = /*@__PURE__*/ _or(6, ($scope) => $text($scope, $scope.e + $scope.f), "a2");
const $count = /*@__PURE__*/ _fill_let("a3", 5, $input_label__OR__count);
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = _fill_let("a4", 8, ($scope) => $if($scope, $scope.i ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
