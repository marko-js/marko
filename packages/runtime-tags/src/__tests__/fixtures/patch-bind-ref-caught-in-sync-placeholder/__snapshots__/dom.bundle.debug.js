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
const $template = "<!><!><!><button class=call> </button>";
const $walks = "b%b%b D l";
function fail() {
	throw new Error("boom");
}
const $await_content__$params = ($scope, late) => _text($scope["#text/0"], late);
const $if_content2__setup = ($scope) => _text($scope["#text/0"], fail());
const $catch_content = _content_resume("__tests__/template.marko/content#7", "<strong>caught</strong>");
const $placeholder_content = _content_resume("__tests__/template.marko/content#6", "<em>loading</em>");
const $for_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $for_content__item_label = /*@__PURE__*/ _const("item_label", ($scope) => $input$1($scope["#childScope/0"], {
	actions: { read: $actions($scope) },
	label: $scope.item_label,
	hold: $hold($scope)
}));
const $for_content__$params = ($scope, item) => $for_content__item_label($scope, item?.label);
const $if_content__for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#5", "input_items/13", ($scope) => $if_content__for($scope, [$scope._._._.input_items, "id"]), ($scope) => $scope._._._, "__tests__/template.marko/subscribers/input_items#12", 0);
const $if_content__setup = $if_content__input_items;
const $try_content2__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content2__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#3", "input_show/12", ($scope) => $try_content2__if($scope, $scope._._.input_show ? 0 : 1), ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_show($scope);
	$try_content2__input_boom($scope);
};
const $try_content2__if2 = /*@__PURE__*/ _if("#text/1", " ", " ", $if_content2__setup);
const $try_content2__input_boom = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_boom#4", "input_boom/14", ($scope) => $try_content2__if2($scope, $scope._._.input_boom ? 0 : 1), ($scope) => $scope._._);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $held = /*@__PURE__*/ _fill("__tests__/template.marko/fill/held#8", /*@__PURE__*/ _fill_let("held/10"));
const $shown = _let("shown/11", ($scope) => _text($scope["#text/3"], $scope.shown));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$shown($scope, $scope.held ? $scope.held.read() : "nothing held");
}));
function $setup($scope) {
	$await_content($scope);
	$held($scope, null);
	$shown($scope, "none");
	$try($scope);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<em> </em>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_late = $await_promise;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_items($scope, input.items);
	$input_boom($scope, input.boom);
	$input_late($scope, input.late);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content2__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_items__closure = /*@__PURE__*/ _closure($if_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_boom__closure = /*@__PURE__*/ _closure($try_content2__input_boom);
const $input_boom = /*@__PURE__*/ _const("input_boom", $input_boom__closure);
const $hold = ($scope) => function(actions) {
	$held($scope._._._._, actions);
};
const $actions = ($scope) => () => $scope.item_label;
_resumed["__tests__/template.marko/fn/$hold#1"] = $hold;
_resumed[_filled_id("__tests__/template.marko/fn/$actions#0 item_label")] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
