// tags/child.marko
const $template$1 = "<button class=hold>hold <!></button><button class=call> </button>";
const $walks$1 = " Db%l D l";
const $held = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/held#1", /*@__PURE__*/ _fill_let("held/8"));
const $shown = _let("shown/9", ($scope) => _text($scope["#text/3"], $scope.shown));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$held($scope, $scope.input_actions);
	});
	_on($scope["#button/2"], "click", function() {
		$shown($scope, $scope.held.read());
	});
});
function $setup$1($scope) {
	$held($scope, null);
	$shown($scope, "none");
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input$1 = ($scope, input) => {
	$input_actions($scope, input.actions);
	$input_label($scope, input.label);
};
const $input_actions = /*@__PURE__*/ _const("input_actions");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_actions($scope["#childScope/0"], { read: $actions($scope) });
};
const $for_content__item_label = /*@__PURE__*/ _const("item_label", ($scope) => $input_label($scope["#childScope/0"], $scope.item_label));
const $for_content__$params = ($scope, item) => $for_content__item_label($scope, item?.label);
const $for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
const $actions = ($scope) => () => $scope.item_label;
_resumed["__tests__/template.marko/fn/$actions#0"] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
