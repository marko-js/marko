// tags/large-label.marko
const $template$2 = "<strong><!> <!> <!></strong>";
const $walks$2 = "D%c%c%l";
const $setup$2 = ($_) => {};
const $input_message$1 = ($scope, input_message) => _text($scope["#text/0"], input_message);
const $input_count$1 = ($scope, input_count) => _text($scope["#text/1"], input_count);
const $input_label$2 = ($scope, input_label) => _text($scope["#text/2"], input_label);
const $input$2 = ($scope, input) => {
	$input_message$1($scope, input.message);
	$input_count$1($scope, input.count);
	$input_label$2($scope, input.label);
};
var large_label_default = /*@__PURE__*/ _template("__tests__/tags/large-label.marko", $template$2, $walks$2, 0, $input$2);

// tags/small-label.marko
const $template$1 = "<small><!> <!> <!></small>";
const $walks$1 = "D%c%c%l";
const $setup$1 = ($_) => {};
const $input_message = ($scope, input_message) => _text($scope["#text/0"], input_message);
const $input_count = ($scope, input_count) => _text($scope["#text/1"], input_count);
const $input_label$1 = ($scope, input_label) => _text($scope["#text/2"], input_label);
const $input$1 = ($scope, input) => {
	$input_message($scope, input.message);
	$input_count($scope, input.count);
	$input_label$1($scope, input.label);
};
var small_label_default = /*@__PURE__*/ _template("__tests__/tags/small-label.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#5", "input_error/11", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $catch_content__input_large__OR__input_label__OR__count__OR__err_message = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_large+input_label+count+err_message#9", 4, ($scope) => $catch_content__dynamicTag($scope, $scope._.input_large ? large_label_default : small_label_default, ($_) => ({
	message: $scope.err_message,
	count: $scope._.count,
	label: $scope._.input_label
})), 3);
const $catch_content__input_large = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_large#2", "input_large/9", $catch_content__input_large__OR__input_label__OR__count__OR__err_message, 0, "__tests__/template.marko/subscribers/input_large#7", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_large($scope);
	$catch_content__input_label($scope);
	$catch_content__count($scope);
};
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/10", $catch_content__input_large__OR__input_label__OR__count__OR__err_message, 0, "__tests__/template.marko/subscribers/input_label#8", 0);
const $catch_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#4", "count/12", $catch_content__input_large__OR__input_label__OR__count__OR__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", $catch_content__input_large__OR__input_label__OR__count__OR__err_message);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $count__closure = /*@__PURE__*/ _closure($catch_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/8", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$count__closure($scope);
}));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_large($scope, input.large);
	$input_label($scope, input.label);
	$input_error($scope, input.error);
};
const $input_large__closure = /*@__PURE__*/ _closure($catch_content__input_large);
const $input_large = /*@__PURE__*/ _const("input_large", $input_large__closure);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
