// tags/rows.marko
const $template$2 = "<ul></ul>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__input_row = /*@__PURE__*/ _register("__tests__/tags/rows.marko/setup/input_row#1", /*@__PURE__*/ _for_closure("#ul/0", ($scope) => $for_content__dynamicTag($scope, $scope._.input_row), 5));
const $for_content__setup = $for_content__input_row;
const $for = /*@__PURE__*/ _for_until_unkeyed("#ul/0", "<li><!></li>", "D%", $for_content__setup);
const $input_count = ($scope, input_count) => $for($scope, [input_count]);
const $input$2 = ($scope, input) => {
	$input_count($scope, input.count);
	$input_row($scope, input.row);
};
const $input_row = /*@__PURE__*/ _const("input_row", $for_content__input_row);
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template$2, " b", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputopendivsection_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $inputopendivsection_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_actions#1", "input_actions/5", ($scope) => $inputopendivsection_content__dynamicTag($scope, $scope._.input_actions), 0, "__tests__/tags/wrap.marko/subscribers/input_actions#2", 0);
const $inputopendivsection_content__setup = $inputopendivsection_content__input_actions;
const $inputopendivsection_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#0", "<!><!><!>", "b%", $inputopendivsection_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputopendivsection_content);
const $input_open = ($scope, input_open) => $dynamicTag($scope, input_open ? "div" : "section");
const $input$1 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_actions($scope, input.actions);
};
const $input_actions__closure = /*@__PURE__*/ _closure($inputopendivsection_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<p> </p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&D l`)(" b", "b%c");
const $row_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, $scope._.count > 1 ? 1 : 2);
}));
const $row_content__setup = $row_content__setup__script;
const $row_content = _content_resume("__tests__/template.marko/content#2", "<button>row</button>", " ", $row_content__setup);
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#1", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#5", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#0", "<em> </em>", "D ", $actions_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#4", /*@__PURE__*/ _fill_let("count/6", ($scope) => {
	$input_count($scope["#childScope/0"], $scope.count);
	$input_open($scope["#childScope/1"], $scope.count > 1);
}));
function $setup($scope) {
	$input_row($scope["#childScope/0"], attrTag({ content: $row_content($scope) }));
	$input_actions($scope["#childScope/1"], attrTag({ content: $actions_content($scope) }));
	$count($scope, 1);
}
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_text($scope["#text/2"], $scope.input_title);
	$input_title__closure($scope);
});
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
