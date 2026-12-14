// tags/label/index.marko
const $template = "<em> </em>";
const $input_text = ($scope, input_text) => _text($scope.a, input_text);

// template.marko
const $if_content__input_suffix__OR__count = /*@__PURE__*/ _or(1, ($scope) => $input_text($scope.a, $scope._.g + $scope._.f), "a0");
const $if_content__input_suffix = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_suffix__OR__count, "a2");
const $if_content__setup = ($scope) => {
	$if_content__input_suffix._($scope);
	$if_content__count._($scope);
};
const $if_content__count = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_suffix__OR__count);
const $count = /*@__PURE__*/ _fill_let("a3", 6, $if_content__count);
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $show = /*@__PURE__*/ _fill_let("a4", 7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.b, "click", function() {
		$count($scope, $scope.g + 1);
	});
	_on($scope.c, "click", function() {
		$show($scope, !$scope.h);
	});
});
