// tags/one.marko
const $template$1 = "<i>one <!></i>";
const $walks$1 = "Db%l";
const $input_id$3 = ($scope, input_id) => _text($scope.a, input_id);
const $input$1 = ($scope, input) => $input_id$3($scope, input.id);
var one_default = /*@__PURE__*/ _template("d", $template$1, $walks$1, 0, $input$1);

// tags/two.marko
const $template = "<b>two <!></b>";
const $walks = "Db%l";
const $input_id$2 = ($scope, input_id) => _text($scope.a, input_id);
const $input = ($scope, input) => $input_id$2($scope, input.id);
var two_default = /*@__PURE__*/ _template("e", $template, $walks, 0, $input);

// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e));
const $if = /*@__PURE__*/ _if(0, "<section><!></section>", "D%", $if_content__input_content);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);

// tags/child.marko
const $try_content__input_id = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "b1");
const $try_content__setup = $try_content__input_id;
const $placeholder_content__input_id = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "b0");
const $placeholder_content = _content("b2", "loading <!>", "b%", $placeholder_content__input_id);
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $wrap_content__input_which__OR__input_id = /*@__PURE__*/ _or(2, ($scope) => $wrap_content__dynamicTag($scope, $scope._.e ? one_default : two_default, ($_) => ({ id: $scope._.f })));
const $wrap_content__input_which = /*@__PURE__*/ _closure_get(6, $wrap_content__input_which__OR__input_id, 0, "b3");
const $wrap_content__try = /*@__PURE__*/ _try(1, "<p> </p>", "D ", $try_content__setup, $placeholder_content);
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_which($scope);
	$wrap_content__input_id($scope);
	$wrap_content__try($scope);
};
const $wrap_content__input_id = /*@__PURE__*/ _closure_get(7, $wrap_content__input_which__OR__input_id, 0, "b4");
const $wrap_content = _content("b5", "<!><!><!><!>", "b%b%", $wrap_content__setup);
const $input_show = ($scope, input_show) => $input_show$1($scope.a, input_show);
const $input_which__closure = /*@__PURE__*/ _closure($wrap_content__input_which);
const $input_which$1 = /*@__PURE__*/ _const(4, $input_which__closure);
const $input_id__closure = /*@__PURE__*/ _closure($wrap_content__input_id, $placeholder_content__input_id, $try_content__input_id);
const $input_id$1 = /*@__PURE__*/ _const(5, $input_id__closure);

// tags/mid.marko
const $input_which = ($scope, input_which) => {
	$input_which$1($scope.a, input_which);
	$input_id$1($scope.b, String(input_which));
};
const $input_id = ($scope, input_id) => {
	$input_id$1($scope.a, input_id);
	$input_which$1($scope.b, input_id === "zz");
};

// template.marko
const $n = /*@__PURE__*/ _let(7, ($scope) => {
	$input_which$1($scope.b, $scope.h % 2 === 0);
	$input_id$1($scope.c, "i" + $scope.h);
	$input_show($scope.d, $scope.h % 2 === 0);
	$input_which($scope.f, $scope.h % 2 === 0);
	$input_id($scope.g, "i" + $scope.h);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
