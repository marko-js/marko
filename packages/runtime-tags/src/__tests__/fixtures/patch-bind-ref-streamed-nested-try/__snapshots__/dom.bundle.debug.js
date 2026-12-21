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
const $placeholder_content2 = _content_resume("__tests__/template.marko/content#6", "<em>inner</em>");
const $placeholder_content = _content_resume("__tests__/template.marko/content#5", "<em>loading</em>");
const $for_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $for_content__item_label = /*@__PURE__*/ _const("item_label", ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions($scope) },
	label: $scope.item_label,
	hold: $hold($scope)
}));
const $for_content__$params = ($scope, item) => $for_content__item_label($scope, item?.label);
const $await_content2__for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $await_content2__$params = ($scope, items) => $await_content2__for($scope, [items, "id"]);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#4", "input_items/10", ($scope) => $try_content2__await_promise($scope, $scope._._._.input_items), ($scope) => $scope._._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_items($scope);
	$await_content2($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, outer) => _text($scope["#text/0"], outer);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<h2> </h2><!><!>", "D l%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_outer = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_outer#3", "input_outer/9", ($scope) => $try_content__await_promise($scope, $scope._.input_outer));
const $try_content__setup = ($scope) => {
	$try_content__input_outer($scope);
	$await_content($scope);
};
const $held = /*@__PURE__*/ _fill("__tests__/template.marko/fill/held#7", /*@__PURE__*/ _fill_let("held/7"));
const $shown = _let("shown/8", ($scope) => _text($scope["#text/2"], $scope.shown));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$shown($scope, $scope.held.read());
}));
function $setup($scope) {
	$held($scope, null);
	$shown($scope, "none");
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_outer($scope, input.outer);
	$input_items($scope, input.items);
};
const $input_outer__closure = /*@__PURE__*/ _closure($try_content__input_outer);
const $input_outer = /*@__PURE__*/ _const("input_outer", $input_outer__closure);
const $input_items__closure = /*@__PURE__*/ _closure($try_content2__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $hold = ($scope) => function(actions) {
	$held($scope._._._._._, actions);
};
const $actions = ($scope) => () => $scope.item_label;
_resumed["__tests__/template.marko/fn/$hold#1"] = $hold;
_resumed[_filled_id("__tests__/template.marko/fn/$actions#0 item_label")] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
