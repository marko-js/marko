// template.marko
const $for_content__input_note = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.c, $scope._.e), "a0", 6);
const $for_content__setup = ($scope) => {
	$for_content__input_note._($scope);
	_text($scope.a, $scope.M);
};
const $for_content__$params = ($scope, $_, v) => _text($scope.b, v);
const $for = /*@__PURE__*/ _for_in(0, "<li><!>=<!> (<!>)</li>", "D%c%c%", $for_content__setup, $for_content__$params);
const $pairs = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $for($scope, [$scope.f]));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$pairs($scope, {
		...$scope.f,
		["k" + Object.keys($scope.f).length]: 2
	});
}));
