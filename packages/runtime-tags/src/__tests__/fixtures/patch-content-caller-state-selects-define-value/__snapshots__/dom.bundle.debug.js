// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = ($_) => {};
const $if_content2__input_error = /*@__PURE__*/ _closure_get("input_error/9", ($scope) => _text($scope["#text/0"], $scope._._.input_error), "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", ($scope) => $scope._._, "__tests__/tags/text-area.marko_0_input_error#6/subscribers", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions), "__tests__/tags/text-area.marko_1_input_actions#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__if($scope, $scope._.input_error ? 0 : 1), "__tests__/tags/text-area.marko_1_input_error#0:6/setup");
const $input_onKeyDown__script = _script_patch("__tests__/tags/text-area.marko_0_input_onKeyDown#4 input_onKeyDown", ($scope) => _on($scope["#textarea/0"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if = /*@__PURE__*/ _if("#text/1", "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or(7, ($scope) => $if($scope, $scope.input_actions || $scope.input_error ? 0 : 1), "__tests__/tags/text-area.marko_0_input_actions#5_input_error#6/setup");
const $input_actions = /*@__PURE__*/ _const("input_actions", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_actions($scope);
});
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});
const $input$1 = ($scope, input) => {
	$input_onKeyDown($scope, input.onKeyDown);
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
};
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $Actions_content__input_title = /*@__PURE__*/ _closure_get("input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:4/subscribe", 0, "__tests__/template.marko_0_input_title#4/subscribers", 0);
const $Actions_content__setup = $Actions_content__input_title;
const $Actions_content = _content_resume("__tests__/template.marko_1*content", "<button>send <!></button>", "Db%", $Actions_content__setup);
const $error = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_error#5/fill", "error/5", ($scope) => $input_error($scope["#childScope/0"], $scope.error));
const $Actions = ($scope, Actions) => $input_actions($scope["#childScope/0"], Actions);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_onKeyDown($scope["#childScope/0"]);
	$error($scope, undefined);
	$Actions($scope, { content: $Actions_content($scope) });
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($Actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
