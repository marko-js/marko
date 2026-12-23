// template.marko
const $add_getter = /*@__PURE__*/ _hoist(4);
const $actions2 = ($scope, actions) => $add($scope, actions.add);
const $count = /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, $scope.c);
	$actions2($scope, { add: $actions($scope) });
});
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$add_getter($scope)(1);
}));
const $add = /*@__PURE__*/ _const(4);
const $actions = ($scope) => function(by) {
	$count($scope, $scope.c + by);
};
_resumed.a0 = $actions;
