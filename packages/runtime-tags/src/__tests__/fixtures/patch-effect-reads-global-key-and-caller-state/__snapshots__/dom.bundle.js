// tags/child.marko
const $input_page__OR__input_n__$global_user_name = _fill_global_script_patch("b0 d e", ($scope) => $scope.a.textContent = $scope.$.user.name + ":" + $scope.d + $scope.e, 6, "user", "name", _global_path);
const $input_page__OR__input_n__script = _script_patch("b1 d e", ($scope) => $scope.a.title = $scope.d + $scope.e);
const $input_page__OR__input_n = /*@__PURE__*/ _or(5, ($scope) => {
	$input_page__OR__input_n__$global_user_name($scope);
	$input_page__OR__input_n__script($scope);
}, "b2");
const $input_page = /*@__PURE__*/ _const(3, $input_page__OR__input_n);

// template.marko
const $page = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_page($scope.a, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$page($scope, $scope.f + "!");
}));
