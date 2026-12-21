// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
function len(data) {
	return data.label.length;
}
const $if_content__input_data = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/input_data#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], len($scope._.input_data))));
const $if_content__setup = $if_content__input_data;
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_data$1($scope, input.data);
};
const $input_data$1 = /*@__PURE__*/ _const("input_data", $if_content__input_data);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $catch_content = _content_resume("__tests__/template.marko/content#3", "caught");
const $try_content__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#1", "input_data/6", ($scope) => $input_data$1($scope["#childScope/0"], $scope._.input_data));
const $try_content__setup = ($scope) => {
	$try_content__input_data($scope);
	$try_content__open($scope);
	/* @__PURE__ */ $setup$1($scope["#childScope/0"]);
};
const $try_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#2", "open/7", ($scope) => $input_open($scope["#childScope/0"], $scope._.open));
const $open__closure = /*@__PURE__*/ _closure($try_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/5", $open__closure));
const $try = /*@__PURE__*/ _try("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_data($scope, input.data);
const $input_data__closure = /*@__PURE__*/ _closure($try_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
