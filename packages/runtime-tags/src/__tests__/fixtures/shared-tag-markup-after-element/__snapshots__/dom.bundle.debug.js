// tags/toasts.marko
const $template$1 = "<!><!>";
const $walks$1 = "c";
const $for_content__$params$1 = ($scope, text) => _text($scope["#text/0"], text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed("#output/0", "<p> </p>", "D ", 0, $for_content__$params$1);
const $shared_content__list = /*@__PURE__*/ _let("list/1", ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.list]);
});
const $shared_content__setup = ($scope) => $shared_content__list($scope, []);
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_#shared#0/shared", ($_) => $toast, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<main><!><button class=toggle>toggle</button><button class=remove>remove</button></main>";
const $walks = "D%b b l";
const $for_content__toast_getter = /*@__PURE__*/ _hoist("toast");
const $for_content__row = /*@__PURE__*/ _const("row", ($scope) => {
	_attr_class($scope["#button/0"], `row-${$scope.row}`);
	_text($scope["#text/1"], $scope.row);
});
const $for_content__setup__script = _script("__tests__/template.marko_5", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__toast_getter($scope)(`row ${$scope.row}`);
}));
const $for_content__setup = ($scope) => {
	$setup$1($scope["#childScope/2"]);
	_var($scope, "#childScope/2", $for_content__toast);
	$for_content__setup__script($scope);
};
const $for_content__toast = _var_resume("__tests__/template.marko_5_toast#6/var", /*@__PURE__*/ _const("toast", ($scope) => _debug_assert_hoist($scope.toast)));
const $for_content__$params = $for_content__row;
const $if_content__toast_getter = /*@__PURE__*/ _hoist("toast");
const $if_content__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__toast_getter($scope)("a");
}));
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $if_content__toast);
	$if_content__setup__script($scope);
};
const $if_content__toast = _var_resume("__tests__/template.marko_4_toast#3/var", /*@__PURE__*/ _const("toast", ($scope) => _debug_assert_hoist($scope.toast)));
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "loading...");
const $await_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button class=a>a</button>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => ` b0${_w0}&b`)("c"), $if_content__setup);
const $await_content__show = /*@__PURE__*/ _closure_get("show/5", ($scope) => $await_content__if($scope, $scope._._.show ? 0 : 1), ($scope) => $scope._._, "__tests__/template.marko_2_show#0:3/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__show($scope);
	$await_content__rows($scope);
};
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => ` D l0${_w0}&b`)("c"), $for_content__setup, $for_content__$params);
const $await_content__rows = /*@__PURE__*/ _closure_get("rows/6", ($scope) => $await_content__for($scope, [$scope._._.rows]), ($scope) => $scope._._, "__tests__/template.marko_2_rows#0:4/subscribe");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!><!>", "b%b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(0, 1));
};
const $show__closure = /*@__PURE__*/ _closure($await_content__show);
const $show = /*@__PURE__*/ _let("show/3", $show__closure);
const $rows__closure = /*@__PURE__*/ _closure($await_content__rows);
const $rows = /*@__PURE__*/ _let("rows/4", $rows__closure);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$show($scope, !$scope.show);
	});
	_on($scope["#button/2"], "click", function() {
		$rows($scope, $scope.rows.slice(1));
	});
});
function $setup($scope) {
	$show($scope, true);
	$rows($scope, [1, 2]);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
