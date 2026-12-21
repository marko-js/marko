// tags/alpha.marko
const $template$1 = "<i>A <!></i>";
const $walks$1 = "Db%l";
const $setup__$global_brand = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.$.brand), "brand");
const $setup = $setup__$global_brand;
var alpha_default = /*@__PURE__*/ _template("b", $template$1, $walks$1, $setup);

// tags/beta.marko
const $template = "<b>B</b>";
const $walks = "b";
var beta_default = /*@__PURE__*/ _template("c", $template, "b");

// tags/child.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_value = ($scope, input_value) => $dynamicTag($scope, input_value % 2 ? alpha_default : beta_default);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_value($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
