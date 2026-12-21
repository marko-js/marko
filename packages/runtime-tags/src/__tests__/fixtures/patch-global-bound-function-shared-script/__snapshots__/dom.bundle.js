// tags/kid.marko
const $read2__script = _script_patch(_filled_id("b2 e"), ($scope) => console.log("through function", $scope.e()));
const $read2 = /*@__PURE__*/ _const(4, $read2__script);
const $input_k__$global_theme__script = _fill_global("b1", _script_patch(_filled_id("b1 c"), ($scope) => console.log("direct", $scope.c, $scope.$.theme)), "theme");
const $input_k__$global_theme = /*@__PURE__*/ _fill_global("b3", /*@__PURE__*/ _global_or(3, ($scope) => {
	$read2($scope, $read($scope));
	$input_k__$global_theme__script($scope);
}), "theme");
const $input_k = /*@__PURE__*/ _const(2, $input_k__$global_theme);
const $read = _bind_global(_filled_id("b0 c"), ($scope) => () => $scope.c + $scope.$.theme, "theme");

// template.marko
const $if_content__n = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_k($scope.a, $scope._.h));
const $if = /*@__PURE__*/ _if(3, "", /*@__PURE__*/ ((_w0) => `/${_w0}&`)(""), $if_content__n);
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$if($scope, $scope.h > 1 ? 0 : 1);
	$if_content__n($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
