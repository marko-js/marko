// tags/label-suffix.marko
const $template$2 = "<u> </u>";
const $input_label$2 = ($scope, input_label) => _text($scope.a, input_label);

// tags/huge-label.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<em> </em>${_w0}`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $input_label$1 = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.a, $scope.e);
	$input_label$2($scope.b, $scope.e);
	_return($scope, $scope.e + "!");
});
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var huge_label_default = /*@__PURE__*/ _template("b", $template$1, $walks$1, 0, $input$1);

// tags/tiny-label.marko
const $template = "<b> </b>";
const $walks = "D l";
const $input_label = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	_return($scope, $scope.d + "?");
});
const $input = ($scope, input) => $input_label($scope, input.label);
var tiny_label_default = /*@__PURE__*/ _template("d", $template, "D l", 0, $input);

// template.marko
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1, 0, ($_) => $catch_content__v);
const $catch_content__input_big__OR__input_label = /*@__PURE__*/ _or_setup("a7", 4, ($scope) => $catch_content__dynamicTag($scope, $scope._.d ? huge_label_default : tiny_label_default, ($_) => ({ label: $scope._.e })));
const $catch_content__input_big = /*@__PURE__*/ _closure_get_setup("a2", 6, $catch_content__input_big__OR__input_label, 0, "a5", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_big($scope);
	$catch_content__input_label($scope);
};
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("a3", 7, $catch_content__input_big__OR__input_label, 0, "a6", 0);
const $catch_content__v = _var_resume("a0", ($scope, v) => _text($scope.d, v));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b><!><i> </i>", "D l1bD ", $catch_content__setup, $catch_content__$params);
