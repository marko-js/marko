// template.marko
const $tab_content2__s = /*@__PURE__*/ _closure_get_setup("a4", 8, ($scope) => _text($scope.a, $scope._.g));
const $tab_content2 = _content$1("a3", "B<!>", "b%", $tab_content2__s);
const $tab_content__input_y = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.a, $scope._.f), 0, "a6", 0);
const $tab_content = _content$1("a1", "A<!>", "b%", $tab_content__input_y);
const $s = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($tab_content2__s)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$s($scope, +$scope.g + 1);
}));
