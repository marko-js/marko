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
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "<em>loading</em>");
const $for_content2__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $for_content2__item_label = /*@__PURE__*/ _const("item_label", ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions($scope) },
	label: $scope.item_label,
	hold: $hold($scope)
}));
const $for_content2__$params = ($scope, item) => $for_content2__item_label($scope, item?.label);
const $await_content__for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content2__setup, $for_content2__$params);
const $await_content__$params = ($scope, items) => $await_content__for($scope, [items, "id"]);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__row_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_items#3", "row_items/4", ($scope) => $try_content__await_promise($scope, $scope._.row_items));
const $try_content__setup = ($scope) => {
	$try_content__row_items($scope);
	$await_content($scope);
};
const $for_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $for_content__setup = $for_content__try;
const $for_content__$params = ($scope, row) => $for_content__row_items($scope, row?.items);
const $for_content__row_items__closure = /*@__PURE__*/ _closure($try_content__row_items);
const $for_content__row_items = /*@__PURE__*/ _const("row_items", $for_content__row_items__closure);
const $held = /*@__PURE__*/ _fill("__tests__/template.marko/fill/held#5", /*@__PURE__*/ _fill_let("held/6"));
const $shown = _let("shown/7", ($scope) => _text($scope["#text/2"], $scope.shown));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$shown($scope, $scope.held.read());
}));
function $setup($scope) {
	$held($scope, null);
	$shown($scope, "none");
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
const $hold = ($scope) => function(actions) {
	$held($scope._._._._, actions);
};
const $actions = ($scope) => () => $scope.item_label;
_resumed["__tests__/template.marko/fn/$hold#1"] = $hold;
_resumed[_filled_id("__tests__/template.marko/fn/$actions#0 item_label")] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
