// tags/logger.marko
const $template = "<div></div>";
const $setup__$global_brand = _fill_global("b0", _script_patch("b0", ($scope) => document.querySelector("div").dataset.log = "ran:" + $scope.$.brand), "brand");
const $setup = $setup__$global_brand;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"), $if_content__setup);
const $show = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));
