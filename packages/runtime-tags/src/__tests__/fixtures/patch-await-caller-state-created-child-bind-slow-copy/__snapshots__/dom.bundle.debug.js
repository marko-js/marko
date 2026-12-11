// tags/child-press.marko
const $template$2 = "<button class=press>press</button>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input_onPress__script = _script_patch("__tests__/tags/child-press.marko_0_input_onPress#3 input_onPress", ($scope) => _on($scope["#button/0"], "click", $scope.input_onPress));
const $input_onPress = /*@__PURE__*/ _const("input_onPress", $input_onPress__script);
const $input$2 = ($scope, input) => $input_onPress($scope, input.onPress);
var child_press_default = /*@__PURE__*/ _template("__tests__/tags/child-press.marko", $template$2, " b", 0, $input$2);

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__setup = ($scope) => $input_onPress($scope["#childScope/0"], $onPress($scope));
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$2), /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b"), $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label");
const $onPress = ($scope) => function(event) {
	event.target.textContent = "pressed:" + $scope._.input_label;
};
_resumed["__tests__/tags/show-await.marko_1/onPress"] = $onPress;
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_label($scope["#childScope/0"], "static");
};
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#6/fill", "p/6", $if_content__p);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
