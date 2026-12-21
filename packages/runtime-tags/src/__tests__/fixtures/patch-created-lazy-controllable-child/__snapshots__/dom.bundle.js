// tags/tab-editor.marko
const $selected = _fill_let_change("c0", 6, ($scope) => _text($scope.a, String($scope.g)));
const $input_tab__OR__input_tabChange = /*@__PURE__*/ _or_setup("c1", 5, ($scope) => $selected($scope, $scope.d, $scope.e));
const $input_tab = /*@__PURE__*/ _const(3, $input_tab__OR__input_tabChange);

// tags/route-pg.marko
const $tab = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(2, ($scope) => $input_tab($scope.a, $scope.c)));
const $setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$tab($scope, +$scope.c + 1);
}));
const $tabChange = ($scope) => (_new_tab) => $tab($scope, _new_tab);
_resumed.b0 = $tabChange;
