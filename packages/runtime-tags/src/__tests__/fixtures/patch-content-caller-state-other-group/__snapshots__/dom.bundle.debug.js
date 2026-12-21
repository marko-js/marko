// tags/text-area.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $if_content__input_error__OR__input_count = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_error+input_count#4", 2, ($scope) => _text($scope["#text/0"], $scope._.input_error + $scope._.input_count));
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#1", /*@__PURE__*/ _if_closure("#div/0", 0, $if_content__input_error__OR__input_count));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$if_content__input_count._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__input_count = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_count#2", /*@__PURE__*/ _if_closure("#div/0", 0, $if_content__input_error__OR__input_count));
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#3", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if = /*@__PURE__*/ _if("#div/0", "<span> </span><!><!>", "D l%", $if_content__setup);
const $input_error$1 = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $input$1 = ($scope, input) => {
	$input_error$1($scope, input.error);
	$input_count($scope, input.count);
	$input_actions($scope, input.actions);
};
const $input_count = /*@__PURE__*/ _const("input_count", $if_content__input_count);
const $input_actions = /*@__PURE__*/ _const("input_actions", $if_content__input_actions);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $actions_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $actions_content__setup = $actions_content__setup__script;
const $actions_content = _content_resume("__tests__/template.marko/content#0", "<button>+</button>", " ", $actions_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/4", ($scope) => $input_count($scope["#childScope/0"], $scope.count)));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$count($scope, 0);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/0"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
