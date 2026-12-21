// tags/widget/index.marko
const $template = "<p><!>:<!></p>";
const $walks = "D%c%l";
const $mounted__script = _script("b0", ($scope) => _lifecycle($scope, { onMount: function() {
	$mounted($scope, +$scope.f + 1);
} }));
const $mounted = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => {
	_text($scope.b, $scope.f);
	$mounted__script($scope);
}));
function $setup($scope) {
	$mounted($scope, 0);
}
const $input_label = ($scope, input_label) => _text($scope.a, input_label);

// template.marko
const $if_content__input_label = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_label($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup($scope.a);
};
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $show = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$show($scope, !$scope.f);
}));
