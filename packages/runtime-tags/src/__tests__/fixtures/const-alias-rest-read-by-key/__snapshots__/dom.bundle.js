// template.marko
const $if_content__others__script = _script("a3", ($scope) => _attrs_script($scope, "a"));
const $user = /*@__PURE__*/ _let(12, ($scope) => {
	$attrs($scope, (({ id, ...attrs }) => attrs)($scope.m));
	$user_title($scope, $scope.m.title);
});
const $attrs__script = _script("a1", ($scope) => _attrs_script($scope, "b"));
const $attrs = /*@__PURE__*/ _const(13, ($scope) => {
	_attrs_content($scope, "b", $scope.n);
	$attrs__script($scope);
});
const $user_title = /*@__PURE__*/ _const(14, ($scope) => _text($scope.c, $scope.o));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$user($scope, {
		...$scope.m,
		title: "Baker"
	});
}));
const $rest__script = _script("a0", ($scope) => _attrs_script($scope, "e"));
