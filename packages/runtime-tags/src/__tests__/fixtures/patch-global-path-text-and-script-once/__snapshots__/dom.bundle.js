// template.marko
const $if_content__input_label__$global_user = /*@__PURE__*/ _fill_global("a1", ($scope) => _text($scope.a, $scope.$.user.name + $scope._.e), 1, "user", "name", _global_path);
const $if_content__input_label__$global_user_name = _fill_global_script_patch("a0 ^e", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.user.name, $scope._.e);
}, 2, "user", "name", _global_path);
const $if_content__input_label = /*@__PURE__*/ _if_closure(1, 0, ($scope) => {
	$if_content__input_label__$global_user($scope);
	$if_content__input_label__$global_user_name($scope);
}, "a2");
const $if = /*@__PURE__*/ _if(1, "<em> </em>", "D ", $if_content__input_label);
const $open = /*@__PURE__*/ _fill_let("a4", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
