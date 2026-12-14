// tags/kid.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__value__script = _script("__tests__/tags/kid.marko_1_value#0:5", ($scope) => console.log("child", $scope._.value));
const $if_content__value = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_text($scope["#text/1"], $scope._.value);
	$if_content__value__script($scope);
}, "__tests__/tags/kid.marko_1_value#0:5/setup");
const $if_content__setup__script = _script("__tests__/tags/kid.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope._, $scope._.value + "!");
}));
const $if_content__setup = ($scope) => {
	$if_content__value._($scope);
	$if_content__setup__script($scope);
};
const $value = /*@__PURE__*/ _fill_let("__tests__/tags/kid.marko_0_value#5/fill", "value/5", $if_content__value);
const $input_label$1 = $value;
const $if = /*@__PURE__*/ _if("#text/0", "<button class=kid> </button>", " D ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_label$1($scope, input.label);
	$input_show$1($scope, input.show);
};
var kid_default = /*@__PURE__*/ _template("__tests__/tags/kid.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<button class=page> </button><!><!>";
const $walks = " D l%c";
function fail() {
	throw new Error("local");
}
const $catch_content = _content_resume("__tests__/template.marko_2*content", "broken");
const $try_content__input_label__OR__n = /*@__PURE__*/ _or(2, ($scope) => _text($scope["#text/0"], $scope._.n === 1 ? fail() : $scope._.input_label), "__tests__/template.marko_1_input_label#0:5_n#0:7/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => {
	$input_label$1($scope["#childScope/1"], $scope._.input_label);
	$try_content__input_label__OR__n($scope);
}, "__tests__/template.marko_1_input_label#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_show($scope);
	$try_content__n($scope);
};
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/9", ($scope) => $input_show$1($scope["#childScope/1"], $scope._.input_show), "__tests__/template.marko_1_input_show#0:6/subscribe");
const $try_content__n = /*@__PURE__*/ _closure_get("n/10", $try_content__input_label__OR__n, "__tests__/template.marko_1_n#0:7/subscribe");
const $n__closure = /*@__PURE__*/ _closure($try_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#7/fill", "n/7", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$n__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/2", /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c"), $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
