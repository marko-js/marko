// tags/a.marko
const $template$1 = "";
const $walks$1 = "";
const $input_content$1 = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var a_default = /*@__PURE__*/ _template("b", "", "", 0, $input$1);

// tags/b.marko
const $template = "<i></i>";
const $walks = "b";
const $input_content = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $input = ($scope, input) => $input_content($scope, input.content);
var b_default = /*@__PURE__*/ _template("c", $template, "b", 0, $input);

// tags/wrap.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $item);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag(3);
const $input_tag__OR__item = /*@__PURE__*/ _or(11, ($scope) => $dynamicTag3($scope, $scope.j || "p", ($_) => ({ content: $scope.k })), "e2", 1, 1);
const $item = _fill_var_resume("e0", /*@__PURE__*/ _const(10, ($scope) => {
	$dynamicTag2($scope, $scope.k);
	$input_tag__OR__item($scope);
}));
const $input_first__OR__input_content = /*@__PURE__*/ _or(8, ($scope) => $dynamicTag($scope, $scope.g ? a_default : b_default, ($_) => ({ content: $scope.h })), "e1");
const $input_first = /*@__PURE__*/ _const(6, $input_first__OR__input_content);

// tags/host.marko
const $Item_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.b, $scope._.e), "d2", 0, "d4", 0);
const $Item_content__setup__script = _script("d1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope._.e);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__script($scope);
};
const $Item_content = _content$1("d0", "<button> </button>", " D ", $Item_content__setup);
const $first = /*@__PURE__*/ _fill_let("d5", 6, ($scope) => $input_first($scope.b, $scope.g));
const $setup__script = _script("d3", ($scope) => _on($scope.a, "click", function() {
	$first($scope, !$scope.g);
}));
