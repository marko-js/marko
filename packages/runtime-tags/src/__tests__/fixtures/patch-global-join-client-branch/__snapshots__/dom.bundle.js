// template.marko
const $if_content__input_a = /*@__PURE__*/ _if_closure(2, 0, /* @__PURE__ */ _fill_global("a0", ($scope) => _text($scope.a, $scope._.f + $scope.$.g), 1, "g"), "a1");
const $if = /*@__PURE__*/ _if(2, "<p>t:<!></p>", "Db%", $if_content__input_a);
const $s = /*@__PURE__*/ _fill_let("a3", 6, ($scope) => {
	_text($scope.b, $scope.g);
	$if($scope, $scope.g % 2 === 1 ? 0 : 1);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$s($scope, +$scope.g + 1);
}));
