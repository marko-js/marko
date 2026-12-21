// tags/child.marko
const $template$1 = "<button class=hold>hold <!></button>";
const $walks$1 = " Db%l";
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input.hold($scope.input.actions);
}));
const $setup$1 = $setup__script$1;
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => _text($scope["#text/1"], $scope.input.label));
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><button class=call> </button>";
const $walks = "b%b D l";
const $placeholder_content = _content_resume("__tests__/template.marko/content#6", "<em>loading</em>");
const $else_content__data_label__OR__text = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/data_label+text#15", 2, ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions2($scope) },
	label: $scope._.data_label,
	hold: $hold2($scope)
}));
const $else_content__text = /*@__PURE__*/ _const("text", $else_content__data_label__OR__text);
const $else_content__data_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/data_label#14", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => {
	$else_content__text($scope, "second:" + $scope._.data_label);
	$else_content__data_label__OR__text($scope);
}));
const $else_content__setup = ($scope) => {
	$else_content__data_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__data_label__OR__text = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/data_label+text#12", 2, ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions($scope) },
	label: $scope._.data_label,
	hold: $hold($scope)
}));
const $if_content__text = /*@__PURE__*/ _const("text", $if_content__data_label__OR__text);
const $if_content__data_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/data_label#11", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$if_content__text($scope, "first:" + $scope._.data_label);
	$if_content__data_label__OR__text($scope);
}));
const $if_content__setup = ($scope) => {
	$if_content__data_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $await_content__if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup, $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $else_content__setup);
const $await_content__$params = ($scope, data) => {
	$await_content__if($scope, data?.first ? 0 : 1);
	$await_content__data_label($scope, data?.label);
};
const $await_content__data_label = /*@__PURE__*/ _const("data_label", ($scope) => {
	$if_content__data_label($scope);
	$else_content__data_label($scope);
});
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#5", "input_data/8", ($scope) => $try_content__await_promise($scope, $scope._.input_data));
const $try_content__setup = ($scope) => {
	$try_content__input_data($scope);
	$await_content($scope);
};
const $held = /*@__PURE__*/ _fill("__tests__/template.marko/fill/held#7", /*@__PURE__*/ _fill_let("held/6"));
const $shown = _let("shown/7", ($scope) => _text($scope["#text/2"], $scope.shown));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#4", ($scope) => _on($scope["#button/1"], "click", function() {
	$shown($scope, $scope.held.read());
}));
function $setup($scope) {
	$held($scope, null);
	$shown($scope, "none");
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_data($scope, input.data);
const $input_data__closure = /*@__PURE__*/ _closure($try_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
const $hold2 = ($scope) => function(actions) {
	$held($scope._._._, actions);
};
const $actions2 = ($scope) => () => $scope.text;
const $hold = ($scope) => function(actions) {
	$held($scope._._._, actions);
};
const $actions = ($scope) => () => $scope.text;
_resumed["__tests__/template.marko/fn/$hold2#3"] = $hold2;
_resumed[_filled_id("__tests__/template.marko/fn/$actions2#2 text")] = $actions2;
_resumed["__tests__/template.marko/fn/$hold#1"] = $hold;
_resumed[_filled_id("__tests__/template.marko/fn/$actions#0 text")] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
