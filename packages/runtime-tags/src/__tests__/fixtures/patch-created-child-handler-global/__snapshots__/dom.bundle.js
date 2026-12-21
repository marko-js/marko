// tags/detail.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function(event) {
	const { open, name } = $scope.c;
	event.target.textContent = open ? name : "hidden";
}));
const $input = /*@__PURE__*/ _const(2);

// tags/row.marko
const $input_open__$global_user = /*@__PURE__*/ _fill_global("c0", /*@__PURE__*/ _global_or(4, ($scope) => $input($scope.a, {
	name: $scope.$.user,
	open: $scope.d
})), "user");
const $input_open = /*@__PURE__*/ _const(3, $input_open__$global_user);

// template.marko
const $if_content__open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $input_open($scope.b, $scope.c)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
