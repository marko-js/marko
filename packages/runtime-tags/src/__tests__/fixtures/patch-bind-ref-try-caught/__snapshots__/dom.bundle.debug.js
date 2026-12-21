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
const $template = "<!><!><button class=fail>fail</button><button class=call> </button>";
const $walks = "b%b b D l";
function fail() {
	throw new Error("caught");
}
const $if_content__setup = ($scope) => _text($scope["#text/0"], fail());
const $catch_content = _content_resume("__tests__/template.marko/content#5", "<strong>caught</strong>");
const $for_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $for_content__item_label = /*@__PURE__*/ _const("item_label", ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions($scope) },
	label: $scope.item_label,
	hold: $hold($scope)
}));
const $for_content__$params = ($scope, item) => $for_content__item_label($scope, item?.label);
const $try_content__for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $try_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#3", "input_items/10", ($scope) => $try_content__for($scope, [$scope._.input_items, "id"]));
const $try_content__setup = ($scope) => {
	$try_content__input_items($scope);
	$try_content__failed($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/1", " ", " ", $if_content__setup);
const $try_content__failed = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/failed#4", "failed/11", ($scope) => $try_content__if($scope, $scope._.failed ? 0 : 1));
const $held = /*@__PURE__*/ _fill("__tests__/template.marko/fill/held#6", /*@__PURE__*/ _fill_let("held/7"));
const $shown = _let("shown/8", ($scope) => _text($scope["#text/3"], $scope.shown));
const $failed__closure = /*@__PURE__*/ _closure($try_content__failed);
const $failed = /*@__PURE__*/ _fill("__tests__/template.marko/fill/failed#7", /*@__PURE__*/ _fill_let("failed/9", $failed__closure));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$failed($scope, true);
	});
	_on($scope["#button/2"], "click", function() {
		$shown($scope, $scope.held.read());
	});
});
function $setup($scope) {
	$held($scope, null);
	$shown($scope, "none");
	$failed($scope, false);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_items($scope, input.items);
const $input_items__closure = /*@__PURE__*/ _closure($try_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $hold = ($scope) => function(actions) {
	$held($scope._._, actions);
};
const $actions = ($scope) => () => $scope.item_label;
_resumed["__tests__/template.marko/fn/$hold#1"] = $hold;
_resumed[_filled_id("__tests__/template.marko/fn/$actions#0 item_label")] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
